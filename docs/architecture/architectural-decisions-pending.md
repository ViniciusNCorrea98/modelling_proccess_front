# Decisões arquiteturais pendentes

As decisões de stack, renderização, roteamento, comunicação direta por `fetch`, ausência de BFF e ausência de tempo real no MVP foram aceitas em [ADR-001 — Baseline da aplicação frontend do MVP](adr-001-frontend-application-baseline.md). Este documento mantém somente as definições ainda abertas.

1. Contratos de API, versionamento, sessão, CSRF e respostas de erro (F0-02).
2. Versões de ferramentas, lint, formatação, testes, cache e estratégia de formulários (F0-03 a F0-04).
3. Padrão de design system e biblioteca de gráficos, quando houver necessidade contratada.
4. Metas de performance, observabilidade e suporte de navegadores.
5. Detalhes de domínio e autorização que dependem da documentação e dos contratos publicados pelo backend.

Cada decisão deve registrar contexto, alternativas, consequência e evidência. Até sua definição, documentos que dependem delas devem explicitar a pendência e não assumir contratos inexistentes.
