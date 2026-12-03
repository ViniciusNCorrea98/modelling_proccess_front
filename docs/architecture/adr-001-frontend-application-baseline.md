# ADR-001 — Baseline da aplicação frontend do MVP

**Status:** ACCEPTED  
**Data:** 12/11/2026

## Contexto

O Smart Process Management é, no MVP, uma aplicação autenticada de produtividade individual. Sua experiência principal é consultar, criar e acompanhar Processos, visualizar relações, operar transições autorizadas, registrar GUT/prazo/tempo e consultar histórico. SEO público não é requisito central; as telas de negócio são privadas.

O backend Spring Boot é a autoridade de regras, autorização, cálculo GUT, histórico e sessão HTTP. A implementação atual expõe `GET /api/session` e concessão/revogação do papel ADMIN; login, logout, CSRF, CORS, erros e recursos de Processo ainda precisam de contratos formais em F0-02. Não existe código, framework, build ou dependência no repositório frontend.

## Requisitos arquiteturais considerados

- Interface modular, tipada, testável, acessível e responsiva.
- Rotas públicas e autenticadas, com proteção de navegação apenas como UX.
- Sessão HTTP por cookie HttpOnly; nenhuma credencial ou token em `localStorage`.
- Comunicação simples com a API Spring, compatível com HTTPS, CORS, CSRF e cookies por ambiente.
- Build estático e hospedagem operacionalmente simples.
- Nenhuma camada, protocolo ou biblioteca adicional sem necessidade comprovada.

## Alternativas avaliadas

| Alternativa                            | Vantagens                                                                                              | Desvantagens e impactos                                                                                                   | Adequação                                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **React + TypeScript + Vite, SPA CSR** | Baixa complexidade operacional; build estático; interfaces interativas; separação clara da API Spring. | Exige fallback de rotas e contrato de origem/cookies/CSRF.                                                                | **Escolhida.** Adequada ao MVP autenticado sem servidor Node. |
| Next.js com SSR/híbrido                | SSR, rotas e recursos de servidor disponíveis.                                                         | Adiciona runtime e encaminhamento de sessão/cookies; não há requisito de SEO ou servidor frontend que justifique o custo. | Não escolher no MVP.                                          |
| SPA sem TypeScript                     | Menor esforço inicial.                                                                                 | Aumenta risco de divergência com DTOs e estados de interface.                                                             | Rejeitada.                                                    |
| BFF entre frontend e Spring            | Poderia agregar APIs ou adaptar contratos.                                                             | Aumenta operação e pode duplicar fronteiras de segurança sem problema concreto.                                           | Rejeitada no MVP.                                             |
| GraphQL                                | Flexibilidade de consulta.                                                                             | Exige novo contrato, gateway/resolvers e governança; não há API GraphQL ou requisito correspondente.                      | Rejeitada no MVP.                                             |
| WebSocket/Socket.IO                    | Atualização imediata.                                                                                  | Exige eventos, reconexão, autorização e consistência; não há colaboração ou alerta em tempo real contratado.              | Rejeitada no MVP.                                             |

## Decisão

Para o MVP, adotar:

- **Next.js com React e TypeScript em modo estrito**, usando App Router e renderização cliente nas telas autenticadas.
- Não adotar SSR dependente de sessão, BFF ou runtime de negócio no frontend; o proxy de desenvolvimento é somente encaminhamento local.
- Usar o roteamento de arquivos do Next.js; não adicionar React Router.
- Rotas públicas separadas das autenticadas. A área autenticada contém somente **Visão geral**, **Processos**, **Prioridades**, **Desempenho** e **Administração**. A proteção no roteador melhora UX, mas não substitui autorização do backend.
- Organização por funcionalidades (`iam`, `processes`, `prioritization`, `performance`, `administration`) e `shared` para layout, UI acessível, configuração e fronteira HTTP. Regras de domínio não serão copiadas para essas features.
- Comunicação **direta** do navegador com a API Spring por `fetch`, encapsulado em adaptador tipado. Não adotar Axios sem uma necessidade que `fetch` não atenda.
- **Sem BFF, GraphQL ou comunicação em tempo real** no MVP.
- Hospedagem com a aplicação Next.js e API na mesma origem pública. A infraestrutura encaminha `/api/*` ao Spring Boot. Em desenvolvimento, o rewrite do Next.js encaminha `/api/*` ao backend local; isso não é BFF.

### Estratégia de origem, proxy e fallback da SPA

- Em desenvolvimento, a configuração do Next.js encaminhará apenas requisições cujo caminho inicia em `/api` para a URL local configurada do Spring Boot. O navegador continua requisitando `/api/*` na origem do Next.js; assim, o proxy elimina CORS apenas no ambiente local e não altera a fronteira direta entre navegador e API.
- O proxy de desenvolvimento não é BFF, não transforma DTOs, não concentra regras de autorização, não armazena credenciais e não deve ser usado como dependência de produção. Seus destino, protocolo e detalhes de segurança devem seguir o contrato de ambientes formalizado em F0-02.
- Na hospedagem da SPA, uma navegação a uma rota do React Router que não corresponda a um arquivo estático deve retornar `index.html`, preservando o código HTTP de sucesso apropriado para a aplicação. Esse fallback não pode capturar `/api/*`, arquivos estáticos existentes nem respostas de erro da API: `/api/*` continua encaminhado ao Spring Boot.

### Responsabilidades da fronteira HTTP

O adaptador único baseado em `fetch` será a fronteira entre as features e a API. Após F0-02 formalizar os contratos, ele deverá:

- aplicar o `base path` e as opções de credenciais compatíveis com a arquitetura same-origin; não persistir, expor ou tentar ler cookies `HttpOnly`;
- anexar a proteção CSRF somente nas operações e com o método, cabeçalho e origem de token definidos pelo backend; nunca inferir ou inventar o mecanismo de CSRF;
- tratar respostas HTTP não bem-sucedidas como erros de integração normalizados para a interface, preservando ao menos o status e os dados seguros previstos no contrato, sem ocultar falhas de autorização;
- desserializar respostas de sucesso segundo o tipo e o formato de corpo contratados, inclusive respostas vazias, e distinguir falha de rede de resposta HTTP;
- deixar decisões de UX — por exemplo, redirecionamento por sessão expirada e mensagens de validação — nas rotas/features consumidoras, usando o estado e o erro normalizado, sem reproduzir regras de negócio.

Antes de F0-02, esta ADR não fixa o modo exato de `credentials`, o fornecimento do token CSRF, o formato de erro ou o comportamento de cada código HTTP. Esses elementos dependem do contrato publicado pelo Spring Boot.

## Justificativas técnicas

O Next.js fornece a estrutura de rotas e build solicitada sem deslocar autenticação ou regras ao cliente. As telas privadas permanecem renderizadas no cliente para que o navegador mantenha a sessão diretamente com o Spring.

Uma mesma origem pública reduz a superfície de CORS e torna cookies de sessão mais previsíveis. Atributos do cookie, CSRF, origem local, códigos de erro e comportamento de login/logout não são inferidos por esta ADR; precisam do contrato explícito de F0-02.

TypeScript estrito cria uma fronteira verificável entre DTOs e modelos de apresentação. React Router atende a navegação aprovada sem introduzir servidor de renderização. A organização por feature mantém coesão e permite que cada caso de uso entre somente quando seu contrato existir.

## Consequências

### Positivas

- Menor custo de implementação, publicação e manutenção do MVP.
- Separação nítida: Spring controla negócio e segurança; React controla apresentação e estado de interface.
- Build estático compatível com CDN, servidor web ou reverse proxy comum.
- Tipagem explícita para contratos e estados de tela.
- Adoção futura de bibliotecas de formulário, cache, gráfico ou estado condicionada a necessidade mensurável.

### Negativas e limites assumidos

- Não há SSR para conteúdo público futuro; necessidade real de SEO exige revisão.
- A SPA requer fallback correto para rotas diretas e renovação de página.
- Segurança de sessão entre origens depende de contrato e infraestrutura; F0-02 bloqueia integração autenticada.
- A primeira carga ocorre no cliente; orçamento de bundle e divisão de código serão definidos na implementação.
- Ausência de BFF não resolve futuras adaptações entre múltiplas APIs; essa necessidade será reavaliada se surgir.

## Implicações para as próximas tarefas F0

| Tarefa | Implicação                                                                                                                   |
| ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| F0-02  | Especificar base path `/api`, login/logout, sessão, CSRF, CORS, erro e 401/403 para o adaptador `fetch`.                     |
| F0-03  | Inicializar Next.js, React e TypeScript estrito; não introduzir BFF ou biblioteca adicional sem justificativa.               |
| F0-04  | Escolher lint, formatação e testes compatíveis; registrar versões na implementação.                                          |
| F0-05  | Expor somente configuração pública de URL/base path e flags; cookies, senhas e segredos ficam fora do bundle.                |
| F0-06  | Criar adaptador `fetch` único, sem ler cookie HttpOnly, conforme F0-02.                                                      |
| F0-07  | Implementar somente casca visual estática, primitives acessíveis e rotas separadas; não simular autorização ou dados de API. |

## Critérios para futura revisão

Revisar esta decisão apenas se houver evidência de: requisito aprovado de SEO/páginas públicas; necessidade comprovada de BFF para múltiplas APIs ou fronteira de segurança; requisito de tempo real com eventos e consistência definidos; limitação de hospedagem que impeça SPA estática same-origin; ou complexidade comprovada que torne insuficiente a solução simples aprovada.

## Pendências que esta ADR não resolve

- Versões de Node.js, React, Vite, TypeScript, React Router e ferramentas de qualidade.
- Contrato formal de login, logout, sessão, CSRF, CORS, erros, versionamento e recursos de Processo.
- Provedor de hospedagem, domínio, TLS, reverse proxy e nomes dos ambientes.
- Orçamento de performance, navegadores suportados, observabilidade e biblioteca de gráficos.

Essas pendências pertencem a F0-02 a F0-05 ou decisões posteriores. A aprovação desta ADR autoriza somente o bootstrap previsto em F0-03; não autoriza funcionalidades de negócio.
