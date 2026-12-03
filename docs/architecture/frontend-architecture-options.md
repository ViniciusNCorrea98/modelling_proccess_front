# Opções de arquitetura frontend

## React + TypeScript + Vite — decisão registrada

React com TypeScript estrito e Vite foi aceito como a base da SPA CSR do MVP. Vite provê desenvolvimento e build; não é frontend, BFF nem backend. A decisão, suas alternativas e consequências estão em [ADR-001 — Baseline da aplicação frontend do MVP](adr-001-frontend-application-baseline.md).

## Alternativas e critérios

A decisão considerou necessidade de SSR/SEO, hospedagem, experiência da equipe, acessibilidade, testes, desempenho, integração de sessão e custo operacional. Uma revisão exige os critérios registrados na ADR.

## Camadas

- **Frontend:** código executado no cliente, apresentação, interação, estado de tela e chamadas autorizadas.
- **Build tool:** transforma, empacota e serve o frontend durante desenvolvimento; não contém regras de negócio de runtime.
- **BFF:** serviço intermediário opcional, adaptando contratos, agregando chamadas ou protegendo fronteiras; não deve duplicar domínio.
- **Backend:** autenticação, autorização, regras, persistência, integridade, cálculos e contratos de negócio.

Socket.IO é apenas uma possibilidade de transporte em tempo real; sua necessidade ainda não está comprovada. Ver [architectural-decisions-pending](architectural-decisions-pending.md).
