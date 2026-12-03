# Gestão de sessão

O frontend não lê nem persiste o identificador de sessão. A implementação usa `HttpSession`, mas os atributos do cookie (`HttpOnly`, `SameSite`, `Secure`), duração e remoção não estão configurados nem contratados pelo projeto; a UI não deve depender deles. Requisições devem respeitar a política de credenciais e CSRF publicada pelo backend.

Ao receber sessão expirada, preservar contexto não sensível quando possível, informar o usuário e encaminhar para autenticação; evitar loops e submissões duplicadas. O endpoint existente `GET /api/session` redireciona para `/login` quando anônimo, e o logout padrão exige CSRF; ambos ainda não constituem fluxo SPA utilizável por falta do contrato CSRF. Timeout, renovação e atributos de cookie continuam pendentes. Ver [contrato HTTP mínimo F0-02](../architecture/http-integration-contract-f0-02.md) e [secure-api-communication](../security/secure-api-communication.md).
