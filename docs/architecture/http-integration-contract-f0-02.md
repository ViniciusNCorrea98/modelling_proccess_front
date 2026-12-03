# F0-02 — Contrato HTTP da SPA: autenticação e sessão

**Status:** sincronizado com o backend em 19/11/2026.  
**Fonte normativa:** `modelling_proccess_backend/docs/architecture/spa-http-integration-contract.md`.  
**Escopo:** autenticação, sessão, CSRF e falhas HTTP sob `/api/**`. Recursos de Processo, Área e Tipo ainda não fazem parte deste contrato.

O Spring Boot é a autoridade de autenticação, autorização, sessão e regras. O frontend usa o contrato; não lê nem armazena o identificador de sessão e não cria regras de segurança locais.

## Decisões vigentes

- Autenticação stateful por `HttpSession`; não usar JWT, refresh token ou BFF.
- O cliente chama a API com `credentials: "same-origin"`.
- `JSESSIONID` é `HttpOnly`; somente `XSRF-TOKEN` pode ser lido pelo navegador para ser copiado ao header `X-CSRF-TOKEN`.
- `POST`, `PUT`, `PATCH` e `DELETE` exigem CSRF. `GET`, `HEAD` e `OPTIONS` não exigem.
- Sucessos com corpo retornam `application/json`; falhas de `/api/**` retornam `application/problem+json` conforme RFC 9457.
- Em desenvolvimento, o proxy Next.js encaminha apenas `/api/*` ao backend. Em homologação e produção, SPA e API compartilham a mesma origem pública. Não configurar CORS permissivo.

## Divergências resolvidas desde a versão anterior

| Tema           | Documento anterior (12/11)                           | Contrato vigente                                            | Decisão frontend                                                        |
| -------------- | ---------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| Login          | `POST /login` com formulário e redirecionamento HTML | `POST /api/auth/login` recebe JSON e responde JSON          | Usar somente o endpoint `/api/auth/login`.                              |
| Sessão ausente | `302` para `/login`                                  | `401` Problem Details sem `Location`                        | Tratar `AUTH_REQUIRED` e `SESSION_EXPIRED` como sessão não autenticada. |
| Logout         | `POST /logout` com redirecionamento                  | `POST /api/auth/logout`, resposta `204`                     | Chamar o endpoint de API com CSRF.                                      |
| CSRF           | Sem mecanismo contratual                             | `GET /api/csrf`, cookie `XSRF-TOKEN`, header `X-CSRF-TOKEN` | Fazer bootstrap antes de toda mutação que ainda não tenha token.        |
| Identidade     | Apenas e-mail                                        | `user.id`, `user.email` e `roles`                           | Modelar exatamente os campos publicados; `roles` é apenas UX.           |
| Erros          | Resposta Spring sem formato estável                  | RFC 9457 com `code` estável                                 | Normalizar `ProblemDetail` no cliente; não depender de texto humano.    |

## Contrato publicado

### Bootstrap CSRF

```http
GET /api/csrf

HTTP/1.1 204 No Content
Set-Cookie: XSRF-TOKEN=<valor-opaco>; Path=/; SameSite=Lax
```

O cliente lê o cookie e envia o valor sem transformação no header `X-CSRF-TOKEN`. O token é renovado depois de login e logout; não deve ser persistido em `localStorage` ou logado.

### Login

```http
POST /api/auth/login
Content-Type: application/json
X-CSRF-TOKEN: <valor-de-XSRF-TOKEN>

{"email":"user@example.test","password":"senha-de-exemplo"}

HTTP/1.1 200 OK
Content-Type: application/json

{"user":{"id":"4ae09b12-5305-4f9f-a596-f04dc28de6fb","email":"user@example.test"},"roles":["ADMIN"]}
```

Login inválido responde `401` com `code: "AUTH_INVALID_CREDENTIALS"`; corpo malformado ou inválido responde `400 VALIDATION_FAILED`; CSRF ausente ou inválido responde `403 CSRF_INVALID`. A UI apresenta mensagens seguras e genéricas, sem distinguir e-mail de senha incorretos.

### Sessão atual e logout

```http
GET /api/session

HTTP/1.1 200 OK
Content-Type: application/json

{"user":{"id":"4ae09b12-5305-4f9f-a596-f04dc28de6fb","email":"user@example.test"},"roles":[]}
```

```http
POST /api/auth/logout
X-CSRF-TOKEN: <valor-de-XSRF-TOKEN>

HTTP/1.1 204 No Content
```

Sem sessão, `GET /api/session` retorna `401` com `AUTH_REQUIRED` ou `SESSION_EXPIRED`. Logout invalida a sessão, remove `JSESSIONID` e renova o cookie CSRF.

### Falhas

```json
{
  "type": "urn:smart-process:problem:authentication-required",
  "title": "Autenticação necessária",
  "status": 401,
  "code": "AUTH_REQUIRED",
  "instance": "/api/session"
}
```

|      Status | Código                             | Reação da interface                                                                              |
| ----------: | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
|         400 | `VALIDATION_FAILED`                | Mostrar erro seguro no contexto do formulário.                                                   |
|         401 | `AUTH_INVALID_CREDENTIALS`         | Informar credenciais inválidas sem detalhar a causa.                                             |
|         401 | `AUTH_REQUIRED`, `SESSION_EXPIRED` | Limpar o estado local de identidade e navegar para entrar.                                       |
|         403 | `CSRF_INVALID`                     | Renovar CSRF uma vez e orientar nova tentativa; não repetir automaticamente uma ação de negócio. |
|         403 | `AUTH_FORBIDDEN`                   | Exibir acesso não autorizado; não inferir nova permissão.                                        |
| 404/409/500 | Códigos publicados pelo backend    | Preservar status e usar mensagem segura.                                                         |

## Limites e próximos contratos

O contrato não autoriza o frontend a chamar endpoints de Processo, Área ou Tipo. A próxima fatia deve publicar seus DTOs, filtros, paginação, autorização, erros e exemplos antes de as telas deixarem de usar estados isolados.
