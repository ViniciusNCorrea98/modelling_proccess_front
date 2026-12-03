# Requisitos de qualidade do frontend

## Interface

Toda tela deve ter estados de carregamento, vazio, erro, sucesso e sessão expirada; controles devem indicar ação e resultado; formulários devem validar formato no cliente sem substituir validação do backend.

## Acessibilidade e responsividade

Usar HTML semântico, foco visível, navegação por teclado, rótulos, mensagens associadas aos campos, contraste adequado e equivalentes textuais para gráficos. A interface deve permanecer utilizável em larguras móveis e desktop, sem depender de uma identidade visual já definida.

## Testes e qualidade

Cobrir componentes críticos, fluxos de autenticação, filtros, formulários, estados de erro e integração contratual. Testes unitários, de componente, integração e fluxo devem ser escolhidos pelo risco. Lighthouse é auditoria futura; metas quantitativas ainda estão pendentes. Ver [frontend-performance-strategy](../operations/frontend-performance-strategy.md).
