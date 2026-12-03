# Estrutura funcional da aplicação

## Áreas propostas

- `dashboard`: visão consolidada e alertas contratados;
- `processes`: listagem, pesquisa, filtros, detalhe, cadastro e edição;
- `prioritization`: Matriz GUT, ranking e riscos;
- `performance`: indicadores e histórico;
- `history`: eventos e alterações;
- `iam`: autenticação, sessão e estados de acesso;
- `shared`: layout, navegação, componentes acessíveis, tipos de transporte e tratamento de erro.

Os nomes são uma proposta de organização, não um compromisso com pastas ou rotas. Cada área deve depender de contratos documentados e evitar importar detalhes internos de outra feature. Ver [component-strategy](component-strategy.md) e [integration-boundaries](../architecture/integration-boundaries.md).
