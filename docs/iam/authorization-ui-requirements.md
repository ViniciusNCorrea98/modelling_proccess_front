# Requisitos de UI de autorização

O backend é a autoridade. A interface pode ocultar ou desabilitar ações conhecidas como indisponíveis para melhorar UX, mas toda operação deve continuar protegida no servidor.

Respostas de não autorizado e proibido devem gerar mensagens e estados seguros, sem revelar dados. O backend protege `/api/admin/**` com `ROLE_ADMIN`, mas `GET /api/session` não retorna papel ou permissões; portanto, a matriz de capacidades ainda não está disponível para a UI. Os comportamentos HTTP atualmente comprovados estão no [contrato HTTP mínimo F0-02](../architecture/http-integration-contract-f0-02.md).
