# Requisitos de segurança frontend

- HTTPS em ambientes publicados.
- Nenhum segredo, token sensível ou credencial em código, bundle ou `localStorage`.
- Proteção de rotas como UX, nunca como autorização.
- Sanitização e escape conforme contexto de renderização.
- Mensagens de erro sem dados sensíveis.
- Dependências e origem avaliadas antes de adoção.

CSP, política de navegadores, headers e metas de auditoria são pendentes de arquitetura de implantação.
