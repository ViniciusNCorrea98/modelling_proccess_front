# Fronteiras de integração

## Responsabilidades

O frontend coleta intenção, apresenta dados, controla estado de interface e exibe erros. O backend valida entradas, autoriza operações, aplica transições, calcula GUT/indicadores, persiste dados e fornece histórico.

## Contratos necessários

O estado verificado de sessão, login, logout, CSRF, CORS, erros e recursos de domínio está registrado no [contrato HTTP mínimo F0-02](http-integration-contract-f0-02.md). Persistem sem contrato utilizável para SPA: obtenção/transporte de CSRF, formato de erros, atributos/ciclo de vida de cookies, permissões disponíveis na sessão e todos os recursos de Processo, Área e Tipo. Qualquer integração que dependa desses pontos deve aguardar a publicação do contrato correspondente.

## Atualização

Começar com HTTP enquanto não houver requisito comprovado para tempo real. Socket.IO só deve ser avaliado após definir eventos, reconexão, autorização, consistência e fallback. BFF só deve ser adotado se houver necessidade clara de agregação/adaptação ou fronteira de segurança.
