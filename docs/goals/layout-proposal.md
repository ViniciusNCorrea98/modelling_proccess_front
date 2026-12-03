# Proposta de layout e experiência — MVP

## Decisão

Adotar uma interface de produtividade profissional orientada a **central de gestão do Processo**. A lista serve para localizar e comparar; o detalhe é o espaço de decisão, planejamento, execução e evidência. A referência visual principal está abaixo.

![Referência visual da central de gestão de Processo](assets/process-workspace-layout-reference.png)

Esta é uma direção visual, não um contrato de API nem uma fonte de regra de negócio. Os exemplos de dados da imagem são ilustrativos; o backend continua sendo a autoridade para permissões, cálculos, estados e ações permitidas.

## Fundamentos visuais

- Fundo neutro claro, superfícies brancas e divisórias discretas; sem gradientes, glassmorphism ou sombras pesadas.
- Azul-marinho sóbrio como cor de ação e navegação. Estados usam cor **e texto/ícone**, nunca somente cor.
- Sem cartões dentro de cartões. Cartões são reservados a conteúdo autocontido; listas, tabelas, formulários, histórico e painéis usam uma superfície única com separadores.
- Grade de 8 px, raio de 8–10 px, largura de leitura controlada e densidade adequada a trabalho recorrente.
- Tipografia sem serifa, corpo mínimo de 16 px para conteúdo comum; números, prazos e pontuações usam alinhamento tabular quando possível.

| Token semântico                    | Uso proposto                                          |
| ---------------------------------- | ----------------------------------------------------- |
| `primary` — azul-marinho `#16324F` | navegação ativa, ação primária, foco                  |
| `success` — verde sóbrio           | `Concluído` e confirmação não destrutiva              |
| `warning` — âmbar                  | atenção, GUT `Moderada`/`Alta`, dependência relevante |
| `danger` — vermelho escuro         | atraso, erro, ação irreversível                       |
| `neutral` — cinza-azulado          | contornos, metadados e estados passivos               |

As combinações devem ser verificadas no componente final para contraste WCAG AA: ao menos 4,5:1 para texto normal e 3:1 para componentes e texto grande.

## Arquitetura de informação

Navegação principal fixa em desktop:

1. **Visão geral** — prioridades imediatas e resumo operacional.
2. **Processos** — área principal de consulta, criação e acompanhamento.
3. **Prioridades** — ranking GUT e explicação da classificação automática.
4. **Desempenho** — indicadores históricos fornecidos pelo backend.
5. **Administração** — somente para ADMIN: catálogos de Área/Tipo e papel ADMIN.

Não incluir nesta versão equipe, responsável, atribuição, compartilhamento ou multi-tenancy: todos estão fora do MVP. “Administração” não dá controle operacional geral sobre Processos de terceiros.

## Modelo organizador: processo como central operacional

A tela não deve competir entre uma lista, um dashboard e um histórico. Cada camada responde a uma pergunta distinta:

| Camada              | Pergunta respondida                                 | Conteúdo principal                                                                          |
| ------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Fila de Processos   | O que merece atenção agora?                         | Busca, filtros, prazo, estado, GUT, alertas e relações resumidas.                           |
| Central do Processo | O que preciso decidir ou fazer neste Processo?      | Próxima decisão, mapa de execução, plano, GUT, prazo e tempo.                               |
| Relações            | O que impede, depende ou compõe este trabalho?      | Predecessores, dependentes, dependências impeditivas/informativas e árvore de subprocessos. |
| Evidências          | Por que o estado, a prioridade e o tempo são estes? | Avaliações GUT, apontamentos, justificativas e histórico imutável.                          |
| Análise             | O que mudou ao longo do tempo?                      | Indicadores históricos já calculados/contratados pelo backend.                              |

A prioridade visual é sempre: **próxima decisão → impedimentos → plano de execução → sinais de gestão → evidência histórica**. Assim, a pessoa não precisa interpretar muitos cartões para descobrir o que fazer.

## Tela-base: Processos

O layout de referência prioriza o fluxo de maior recorrência.

| Região            | Conteúdo e comportamento                                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cabeçalho         | Título da página e ação primária `Novo processo`; ações secundárias ficam em menu somente quando houver várias.                                                                                        |
| Barra de consulta | Busca por texto e filtros que dependem do contrato disponível: Estado, Área, Tipo, GUT, prazo e atraso. Mostrar filtros aplicados, limpar filtros e resultado encontrado.                              |
| Lista             | Tabela em desktop com Processo, Estado, Prazo, GUT, Relações e Atualizado. Ordenação, paginação e filtros só são ativados quando suportados pela API.                                                  |
| Painel de detalhe | Abre ao selecionar uma linha e mantém o contexto da lista. Exibe estado, prazo, GUT vigente, relações, subprocessos, tempo, ações e histórico. Em tela estreita, vira uma página própria.              |
| Relações          | Mostrar claramente `dependência impeditiva` versus `informativa`, predecessor/dependente e progresso de subprocessos; uma condição impeditiva explica por que iniciar ou concluir não está disponível. |
| Histórico         | Linha do tempo textual, ordenada cronologicamente, com evento, autor, data/hora, valores relevantes e justificativa quando existir. Nunca tratar como conteúdo editável.                               |

## Central do Processo

Ao abrir um Processo, a primeira aba é uma visão de execução, e não uma cópia da listagem. O cabeçalho fixa título, estado, Área/Tipo, prazo e ações disponíveis. Abaixo dele, as abas separam contextos sem dividir a regra de negócio:

| Aba                    | Objetivo                               | Conteúdo                                                                                                                                       |
| ---------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Visão geral**        | Decidir o próximo passo com segurança. | Chamada “Próxima decisão”; mapa de execução; progresso de subprocessos; GUT vigente; prazo; tempo estimado versus realizado; eventos recentes. |
| **Plano de execução**  | Acompanhar a decomposição do trabalho. | Subprocessos em ordem de árvore, profundidade, estado, dispensa por vínculo e criação/movimentação permitidas. Não é um kanban genérico.       |
| **Relações**           | Entender bloqueios e impacto.          | Grafo e lista acessível de predecessores/dependentes; natureza impeditiva ou informativa; justificativa de remoção quando aplicável.           |
| **Tempo e evidências** | Registrar esforço sem apagar rastros.  | Tentativas, apontamentos válidos, correções, invalidações e comparação com estimativa.                                                         |
| **Histórico**          | Auditar o que mudou.                   | Transições, alterações relevantes, GUT, prazo, relações e justificativas em linha do tempo filtrável.                                          |

### Visão geral da central

O **Mapa de execução** dá uma leitura de causa e efeito: predecessores concluídos, Processo atual, impedimentos e dependentes. Ele deve ter uma lista/estrutura textual equivalente e não substituir a navegação para as relações completas.

O bloco **Próxima decisão** é único, destacado e acionável. Exemplos: “Iniciar disponível”, “Concluir indisponível: há dependência impeditiva pendente” ou “Reabertura requer justificativa, prazo e nova GUT”. Ele explica o motivo e leva à relação ou ao formulário relevante; não tenta burlar a validação do servidor.

Os sinais de gestão ficam em coluna auxiliar, sem virar mosaico de KPIs: GUT vigente (fatores e fórmula), prazo em dias úteis e risco de atraso, e estimado versus realizado. Cada sinal leva à sua aba de evidência.

### Estados e ações

O estado oficial aparece com rótulo textual: `Pendente`, `Em andamento`, `Concluído`, `Reprovado` ou `Cancelado`. “Atrasado”, “bloqueado” e “dispensado” são indicadores contextuais e não novos estados.

- `Iniciar` só aparece habilitado para `Pendente` sem dependências impeditivas pendentes.
- `Concluir` só aparece habilitado para `Em andamento` sem impedimentos e, se houver subprocessos, com cada vínculo concluído ou dispensado.
- `Reprovar`, `Cancelar`, remover uma dependência impeditiva cancelada, invalidar tempo e alterar prazo abrem confirmação com justificativa obrigatória quando a regra exigir.
- `Cancelar` recebe tratamento destrutivo, explica que é irreversível e não usa “Excluir”.
- `Reabrir` é um fluxo guiado: justificativa, decisão explícita de prazo e nova GUT autorizada/registrada; ao final retorna a `Pendente`, sem iniciar tentativa.
- `Registrar tempo` só fica disponível para `Em andamento`; correção e invalidação criam novos registros, nunca edição silenciosa do histórico.

## Formulários e fluxos

`Novo processo` começa enxuto: título obrigatório; descrição, prazo, Área, Tipo, duração estimada e GUT inicial são opcionais. Seções avançadas (relações, subprocessos e GUT) ficam progressivas, sem impedir o registro de um processo simples.

O formulário de GUT apresenta Gravidade, Urgência e Tendência em escala de 1–5, calcula `G × U × T` em tempo real como prévia e mostra a classificação automática: Baixa (1–20), Moderada (21–50), Alta (51–80) ou Crítica (81–125). Avaliação parcial deve ser marcada como apenas informativa e não ordenável.

Validação no cliente orienta formato e campos obrigatórios; o erro retornado pelo servidor prevalece e é mostrado próximo ao contexto que falhou, sem expor detalhes sensíveis. Após sucesso, anunciar a mudança, atualizar a linha/detalhe correspondente e preservar filtro, ordenação e posição de rolagem.

## Visão geral, Prioridades e Desempenho

- **Visão geral:** fila de atenção primeiro (atrasados, críticos e dependências impeditivas), seguida de resumo por estado e atividade recente. Não criar uma parede de cards métricos.
- **Prioridades:** tabela classificável por GUT com fatores visíveis, indicação de empates reais e acesso ao histórico de avaliações; não permitir edição manual da classificação.
- **Desempenho:** cada gráfico informa título, período, unidade, origem e estado de dados. Oferecer tabela ou resumo textual equivalente. Rótulos como “dados insuficientes” são preferíveis a inferências quando a fórmula, período ou população ainda não estiverem contratados.

## Responsividade e acessibilidade

- Desktop: navegação lateral, tabela e painel de detalhe. Largura útil mínima para a tabela com rolagem horizontal controlada quando necessário.
- Tablet: navegação recolhível; painel de detalhe em sobreposição; filtros em quebra previsível.
- Mobile: cabeçalho compacto, menu lateral em gaveta, filtros em gaveta/modal, lista em itens lineares com metadados prioritários e detalhe em rota própria. Nenhuma ação depende de hover.
- Usar `nav`, `main`, cabeçalhos, `table` com cabeçalhos reais quando for tabela, `button` para ações e rótulos associados a campos.
- Ordem de foco segue a leitura; foco sempre visível; `Esc` fecha painéis/modais; diálogos prendem foco e devolvem-no ao disparador.
- Ícones têm texto acessível; status e gráficos possuem equivalente textual; mensagens de erro e sucesso usam região viva apropriada; alvos de toque têm ao menos 44 × 44 px.

## Qualidade e Lighthouse

As metas abaixo são **propostas para aprovação**, pois o projeto ainda não possui orçamento ou metas aprovadas:

| Auditoria em rota representativa autenticada |                                                                   Meta proposta |
| -------------------------------------------- | ------------------------------------------------------------------------------: |
| Lighthouse Accessibility                     |                                                                            ≥ 95 |
| Lighthouse Best Practices                    |                                                                            ≥ 95 |
| Lighthouse SEO                               | ≥ 90 para páginas públicas; N/A para áreas autenticadas bloqueadas de indexação |
| Lighthouse Performance                       |         ≥ 90 em desktop e ≥ 80 em mobile, com ambiente e dados de teste fixados |

Para chegar a esses níveis: renderizar navegação e tabela sem depender de JavaScript desnecessário; paginar no servidor quando o contrato existir; adiar gráficos até entrarem no viewport; reservar dimensões para evitar CLS; usar fontes com estratégia de carregamento; otimizar imagens; não fazer polling de indicadores sem política de cache; testar com teclado, leitor de tela e largura móvel. Medições devem registrar rota, dispositivo, rede, dados e versão para serem comparáveis.

## Rastreabilidade e próximos passos

Esta proposta consolida o ciclo de vida, GUT, dependências, subprocessos, tempo, histórico e limites de autorização documentados no backend `modelling_proccess_backend`, e complementa os requisitos de visualização, qualidade, segurança e desempenho já existentes no frontend.

Antes de implementar telas finais, validar contratos de consulta/mutação, paginação, filtros, formato de erros e fórmulas de indicadores. Não tratar a imagem como especificação pixel a pixel; ela estabelece hierarquia, densidade e tom visual.
