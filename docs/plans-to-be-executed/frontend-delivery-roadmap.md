# Roadmap controlado de desenvolvimento — Frontend MVP

## Objetivo

Entregar o Smart Process Management em incrementos verificáveis, preservando o backend como autoridade de regras, autorização, cálculo GUT, ciclo de vida e histórico. Este plano deriva dos casos UC-01 a UC-12 e dos cenários AT-01 a AT-24 do backend, das referências de UX em [goals](../goals/screen-catalog.md) e dos limites de integração já registrados.

Não é uma linha do tempo por datas: cada fase começa somente quando o seu **gate de entrada** estiver satisfeito e termina com evidência objetiva de aceite.

## Regras de condução

- Entregar fatias verticais: tela, contrato, estados de interface e testes proporcionais juntos.
- Não duplicar regra de negócio no cliente nem simular permissões como controle de segurança.
- Não incluir equipes, responsável, atribuição, compartilhamento, empresas, multi-tenancy, BFF, tempo real ou exportações sem decisão posterior.
- Manter a barra lateral principal padronizada: **Visão geral**, **Processos**, **Prioridades**, **Desempenho** e **Administração**.
- Cada incremento tem estados de carregamento, vazio, erro, sucesso, sessão expirada e indisponibilidade de autorização quando aplicável.

## Gate transversal de contratos

Antes de cada incremento integrado, registrar para o recurso envolvido: endpoint e versão, DTOs, paginação/filtros/ordenação, validações, CSRF/cookies, códigos de erro, comportamento de 401/403 e critérios de invalidação/cache. Enquanto faltar esse contrato, o trabalho pode avançar apenas em componentes estáticos, acessíveis e isolados — não em integrações presumidas.

## Fases

| Fase | Entrega principal                   | Dependência backend | Resultado verificável                                                                          |
| ---- | ----------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| F0   | Decisões e base de entrega          | E-00                | Repositório executável, ambientes definidos, contrato inicial e qualidade automatizada mínima. |
| F1   | Casca da aplicação e sessão         | E-01                | Login, proteção de rotas como UX e recuperação segura de sessão.                               |
| F2   | Catálogos e criação de Processo     | E-02, E-03          | ADMIN administra Área/Tipo; usuário cria, consulta e edita o próprio Processo.                 |
| F3   | Central do Processo e relações      | E-04, E-05          | Hierarquia, dependências e transições refletem as pré-condições do servidor.                   |
| F4   | Priorização, prazo e tempo          | E-06, E-07          | GUT, reavaliação, prazo e apontamentos preservam a semântica do domínio.                       |
| F5   | Visões consolidadas e endurecimento | E-08                | Visão geral, Administração, Desempenho contratado e aceite ponta a ponta.                      |
| F6   | Preparação de liberação             | Pré-produção        | Acessibilidade, performance, segurança, observabilidade e operação aprovadas.                  |

## F0 — Decisões e base de entrega

**Gate de entrada:** decisões de framework/build, roteamento, teste, estilo, ambiente local e estratégia de configuração registradas; contrato de sessão e convenção de erros disponíveis ou explicitamente bloqueados.

**Plano:**

1. Inicializar o frontend com TypeScript e definir a convenção de configuração por ambiente, sem segredos no bundle.
2. Criar layout responsivo, tokens visuais, primitives acessíveis e os cinco destinos da navegação, sem dados falsamente conectados.
3. Definir limites de feature: `iam`, `processes`, `prioritization`, `performance`, `administration` e `shared`.
4. Configurar lint, formatação, testes unitários/componentes e pipeline de verificação.
5. Criar adaptador de API único, tipado e preparado para cookies/CSRF conforme contrato; nenhum token em `localStorage`.

**Saída:** aplicação inicia localmente, as referências de tela são rastreáveis, rotas públicas/privadas estão separadas e a verificação automatizada básica passa.

## F1 — Casca da aplicação e sessão

**Gate de entrada:** contrato de login, consulta de sessão, logout, CSRF e respostas de falha confirmado pelo backend.

**Plano:**

1. Implementar a tela Entrar com e-mail/senha, validação de formato e erro genérico.
2. Consultar a sessão autenticada e derivar estado de acesso sem ler cookie HttpOnly.
3. Implementar redirecionamento após login, retorno controlado de sessão expirada e logout quando contratado.
4. Aplicar proteção de rotas como melhoria de UX; validar 401/403 com mensagens seguras.

**Aceite:** nenhum dado de credencial é registrado em logs ou armazenamento local; falhas não revelam conta existente; navegação autenticada só é exibida quando a sessão é válida.

## F2 — Catálogos, lista e dados básicos de Processo

**Gate de entrada:** contratos de Área/Tipo, criação, leitura, atualização, listagem, paginação e filtros de Processo publicados.

**Plano:**

1. Implementar a fila de Processos: busca, filtros e ordenação somente nos parâmetros suportados.
2. Implementar criação mínima de Processo e edição de dados permitidos, com estados de submissão e erros do servidor próximos ao campo/contexto.
3. Implementar seleção de Área/Tipo ativos; manter inativos legíveis em vínculos existentes.
4. Implementar Administração de catálogos para ADMIN: criar, editar, desativar e reativar; nunca expor exclusão definitiva.
5. Disponibilizar a central de Processo inicialmente com cabeçalho, dados básicos e histórico retornado pelo backend.

**Aceite:** cobre a experiência de UC-01, UC-02 e UC-11; AT-01 a AT-03 e AT-20 a AT-23 possuem teste de contrato/fluxo correspondente no frontend.

## F3 — Estrutura e ciclo de vida do Processo

**Gate de entrada:** contratos para pai–filho, dispensa, dependência, transições e histórico; respostas de pré-condição padronizadas.

**Plano:**

1. Implementar as abas Plano de execução e Relações na central de Processo, com árvore, profundidade e representação textual acessível do mapa.
2. Separar dependências impeditivas de informativas e explicar bloqueios sem criar estados novos.
3. Implementar ações de iniciar, concluir, reprovar, cancelar e reabrir conforme estado retornado e pré-condições apresentadas pelo servidor.
4. Usar fluxos de confirmação e justificativa para ações que exigem evidência; cancelamento não aparece como exclusão.
5. Exibir histórico imutável de transições e relações.

**Aceite:** UI não oferece transição inventada; uma resposta de bloqueio explica a condição e aponta o contexto; os fluxos suportam UC-03 a UC-07 e AT-04 a AT-14.

## F4 — GUT, prazo e tempo

**Gate de entrada:** contratos de avaliações GUT, solicitação/decisão de reavaliação, prazo, dias úteis e apontamentos disponíveis.

**Plano:**

1. Criar componente de avaliação GUT com fatores 1–5, prévia de cálculo e distinção explícita de avaliação parcial.
2. Exibir faixa e ordenação retornadas/calculadas sob contrato; não permitir ajuste manual de classificação.
3. Implementar solicitação de reavaliação, justificativa e histórico de versões.
4. Implementar prazo, alteração justificada, sinalização de atraso e explicação de dias úteis conforme dados do backend.
5. Implementar registro, correção e invalidação de tempo preservando os registros anteriores e a tentativa relacionada.

**Aceite:** cobre UC-08 a UC-10 e AT-15 a AT-19; GUT parcial nunca entra em ranking e tempo não é duplicado visualmente após correção.

## F5 — Visões consolidadas e integração completa

**Gate de entrada:** consultas agregadas aprovadas, com fórmula, período, população, origem, estado de dados e política de cache definidos.

**Plano:**

1. Implementar Visão geral como fila de atenção: vencidos, próximos, dependências impeditivas e prioridades vigentes.
2. Implementar Prioridades com ranking GUT, fatores visíveis e tratamento de empate real.
3. Concluir Administração com acesso a papel ADMIN, incluindo bloqueio visível para última revogação e registro de auditoria retornado pelo backend.
4. Implementar Desempenho apenas para indicadores com contrato; para os demais, mostrar “em definição” ou estado vazio, sem estimar fórmulas.
5. Executar regressão integrada dos fluxos de proprietário e ADMIN contra AT-01 a AT-24.

**Aceite:** páginas consolidadas mostram período/origem/estado dos dados; nenhuma tela sugere gestão operacional de Processo alheio por ADMIN.

## F6 — Preparação de liberação

**Gate de entrada:** MVP funcional completo e ambiente semelhante ao de produção disponível.

**Plano:**

1. Testar teclado, foco, leitor de tela, contraste e responsividade das rotas principais.
2. Executar Lighthouse com ambiente e dados fixos; usar como metas propostas Accessibility ≥95, Best Practices ≥95, Performance ≥90 desktop e ≥80 mobile.
3. Validar HTTPS, CORS, CSRF, cookies Secure/HttpOnly/SameSite, expiração de sessão e ausência de segredos no cliente.
4. Definir observabilidade sem dados sensíveis, correlação de requisições quando suportada e procedimento de resposta a falhas.
5. Executar smoke test de implantação, rollback e checklist de aceite de produto.

**Saída:** evidências de qualidade anexadas à versão, pendências pré-produção do backend resolvidas ou formalmente bloqueadoras, e decisão explícita de liberar.

## Cadência de controle

Para cada fase, abrir um plano curto com: objetivo, contratos envolvidos, histórias/fluxos, riscos, testes, evidência de aceite e decisão de seguir/parar. A revisão de fase deve envolver produto, frontend e backend; mudanças de regra retornam à documentação de domínio antes de mudar a interface.

## Riscos que bloqueiam avanço

| Risco                                     | Ação                                                                             |
| ----------------------------------------- | -------------------------------------------------------------------------------- |
| Contrato de API ausente ou ambíguo        | Pausar integração; documentar exemplo de requisição/resposta e decisão pendente. |
| Regra do domínio não reproduzível pela UI | Exibir estado seguro e solicitar decisão do backend; não criar regra local.      |
| Métrica sem fórmula/período/população     | Não publicar indicador numérico; usar indisponível/em definição.                 |
| Falha de autorização ou sessão            | Tratar como incidente de segurança e bloquear avanço da fase afetada.            |
| Regressão em AT-01 a AT-24                | Corrigir antes de adicionar nova capacidade.                                     |

## Próxima ação recomendada

Executar **F0**: registrar a decisão do framework/build e fechar o contrato mínimo de sessão, erros e Processo (consulta/listagem/criação). Com isso, F1 e o início de F2 podem ocorrer sem criar uma integração fictícia.
