# Requisitos de UI de autenticação

A interface deve oferecer entrada, feedback de validação, estados de carregamento, falha genérica e sucesso sem expor credenciais. O backend atual aceita somente o formulário padrão em `POST /login`, não um endpoint JSON; a integração permanece bloqueada até o contrato de CSRF ser publicado.

Não armazenar tokens em `localStorage` ou em mecanismos equivalentes. Recuperação e MFA são pendentes. O logout padrão existe em `POST /logout`, mas também não possui contrato SPA por depender de CSRF não formalizado. Ver [contrato HTTP mínimo F0-02](../architecture/http-integration-contract-f0-02.md).
