# Estratégia de estado

Classificar estado por origem:

- **Servidor:** processos, histórico e indicadores; deve ter cache, invalidação e sincronização compatíveis com a API.
- **Rota:** filtros, paginação, ordenação e seleção compartilhável quando isso for confirmado pela UX.
- **Interface:** modal, aba, expansão e feedback transitório.
- **Formulário:** rascunho, validação e submissão.
- **Sessão:** estado derivado de chamadas autenticadas, sem expor cookie HttpOnly.

Proposta: começar com o mecanismo mais simples compatível com o framework e introduzir uma solução dedicada apenas se a complexidade justificar. Não duplicar estado derivado nem calcular regras de negócio no cliente. Ver [session-management](../iam/session-management.md) e [frontend-quality-requirements](frontend-quality-requirements.md).
