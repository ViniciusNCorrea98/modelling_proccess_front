# Estratégia de componentes

Separar componentes de domínio/feature, componentes de layout e componentes primitivos acessíveis. Reutilizar somente quando houver responsabilidade estável e API clara; não criar abstrações genéricas sem repetição comprovada.

Componentes devem receber dados e eventos explícitos, manter apresentação separada de carregamento/mutação e expor estados de erro, vazio e indisponibilidade. Tabelas, gráficos e formulários devem possuir alternativa textual ou tabular quando necessário.

Identidade visual definitiva e design system estão fora do escopo atual. Requisitos de acessibilidade e responsividade estão em [frontend-quality-requirements](frontend-quality-requirements.md).
