# Comunicação segura com a API

Usar HTTPS fora de desenvolvimento controlado; definir CORS explicitamente; enviar cookies apenas conforme política de credenciais; aplicar CSRF conforme mecanismo acordado com o backend; tratar 401/403/419 ou equivalentes somente após contrato.

Não inventar cabeçalhos, endpoints ou códigos. A sessão expirada deve invalidar estado de usuário, informar e redirecionar de forma controlada. O comportamento efetivamente implementado e suas lacunas estão no [contrato HTTP mínimo F0-02](../architecture/http-integration-contract-f0-02.md). Ver também [session-management](../iam/session-management.md) e [integration-boundaries](../architecture/integration-boundaries.md).
