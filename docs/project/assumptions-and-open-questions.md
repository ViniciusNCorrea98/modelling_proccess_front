# Premissas e questões abertas

## Premissas confirmadas

- Cookies HttpOnly serão considerados para autenticação.
- Tokens sensíveis não serão armazenados em `localStorage`.
- O backend autoriza operações; esconder controles é apenas uma conveniência de UX.
- O frontend representa o domínio, mas não implementa suas regras.

## Pendências prioritárias

1. URL, versionamento, endpoints e contratos de requisição/resposta.
2. Paginação, filtros, ordenação e convenção de erros.
3. CSRF, CORS, atributos dos cookies e fluxo de expiração.
4. Escalas e classificação da GUT, regras de atraso e definição de cada indicador.
5. Máquina de estados, permissões e ações permitidas por estado.
6. Requisitos reais de tempo real e viabilidade de Socket.IO.
7. Contrato para alertas, atividades recentes e histórico.

Consultar [integration-boundaries](../architecture/integration-boundaries.md), [session-management](../iam/session-management.md) e [architectural-decisions-pending](../architecture/architectural-decisions-pending.md).
