# Estratégia de ambientes

Separar desenvolvimento, testes, homologação e produção por configuração externa e contratos de implantação. URLs, flags e parâmetros não sensíveis podem ser fornecidos por mecanismo apropriado ao build/runtime; credenciais e cookies nunca devem ser versionados.

Ainda pendentes: nomes de ambientes, origem permitida, URL da API, estratégia de configuração em runtime, flags, suporte a mock e política de rotação. Não criar arquivos de segredo.
