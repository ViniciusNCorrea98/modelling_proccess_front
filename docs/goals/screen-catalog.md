# Catálogo de telas fundamentais — MVP

Este catálogo traduz as decisões já levantadas no backend em telas consistentes com a central de Processo aprovada. As imagens são referências de comportamento, hierarquia e tom visual; contratos, autorização e cálculos continuam sob autoridade do backend.

## Percurso principal

```text
Entrar → Visão geral → Processos → Central do Processo
                       ├─ Prioridades (GUT)
                       ├─ Desempenho (contratos analíticos)
                       └─ Administração (somente ADMIN)
```

Não há, no MVP, telas de equipe, responsável, atribuição, compartilhamento, empresas ou gestão operacional de Processos de terceiros.

### Taxonomia única da barra lateral

A barra lateral principal contém somente estes itens, sempre nesta ordem: **Visão geral**, **Processos**, **Prioridades**, **Desempenho** e **Administração**. O termo `Configurações` não é usado. Subprocessos, Relações, Tempo e evidências e Histórico são contextos internos da central de Processo, acessados por abas — não itens da navegação principal.

## 1. Entrar

![Referência de login](assets/login-layout-reference.png)

O login pede somente e-mail e senha. A sessão é estabelecida pelo backend via cookie HttpOnly; o frontend não armazena token em `localStorage`. Cadastro, recuperação de senha, MFA, múltiplos dispositivos e “manter conectado” não devem aparecer até haver contrato aprovado.

- Estados obrigatórios: inicial, validação de campo, enviando, falha genérica, sessão expirada e sucesso/redirecionamento.
- A mensagem de falha não revela se um e-mail existe ou outros detalhes sensíveis.
- O botão desabilita apenas durante o envio; erros preservam os dados não sensíveis já digitados.

## 2. Visão geral

![Referência da visão geral](assets/overview-layout-reference.png)

É uma fila de atenção, não um mural de métricas. A ordem proposta é: vencidos/vence hoje, dependências impeditivas, GUT crítica/alta e pendências de revisão. Cada linha informa o motivo da atenção e leva diretamente à central do Processo.

- Resumo de estado e atividade recente são dados operacionais, não inferências de produtividade.
- O ranking em foco mostra G, U, T, pontuação e faixa, respeitando a ordenação `GUT ↓`, `Urgência ↓`, `Gravidade ↓`, `Tendência ↓`; empates completos não recebem desempate artificial.
- Período, filtros, carregamento, vazio e erro devem estar explícitos quando a API os suportar.

## 3. Processos e central operacional

![Referência da central de Processo](assets/process-workspace-layout-reference.png)

É a tela principal do produto. A lista encontra e compara Processos; ao abrir um item, a central organiza a decisão na sequência: próxima decisão, impedimentos, plano de execução, sinais de gestão e evidências.

| Aba                | Papel                                                                            |
| ------------------ | -------------------------------------------------------------------------------- |
| Visão geral        | Mapa de execução, próxima decisão, GUT vigente, prazo, tempo e eventos recentes. |
| Plano de execução  | Árvore de subprocessos, progresso e dispensa por vínculo.                        |
| Relações           | Predecessores, dependentes e dependências impeditivas/informativas.              |
| Tempo e evidências | Tentativas, apontamentos, correções e invalidações preservadas.                  |
| Histórico          | Transições, mudanças relevantes, justificativas, prazo e avaliações GUT.         |

Os estados são apenas `Pendente`, `Em andamento`, `Concluído`, `Reprovado` e `Cancelado`. Atraso, bloqueio e dispensa são indicadores contextuais. Ações indisponíveis devem explicar a pré-condição faltante; o servidor continua validando todas as transições.

## 4. Prioridades GUT

![Referência de prioridades](assets/priorities-layout-reference.png)

A priorização é uma área de decisão auditável, não um rótulo colorido.

- Cada avaliação completa mostra Gravidade, Urgência e Tendência, na escala 1–5, e calcula `G × U × T` automaticamente.
- Faixas: Baixa 1–20, Moderada 21–50, Alta 51–80 e Crítica 81–125.
- Avaliação parcial é exibida como informativa: não recebe faixa, não ordena e não substitui a vigente.
- O usuário solicita reavaliação com justificativa; não edita manualmente a classificação nem apaga versões anteriores.

## 5. Desempenho

![Referência de desempenho](assets/performance-layout-reference.png)

Esta página mostra análises históricas apenas quando houver contrato, população, período e fórmula definidos. O aviso de metodologia em validação é intencional: evita converter dados incompletos em conclusões falsas.

- Todo gráfico possui tabela ou resumo textual equivalente, período, unidade, origem, carregamento, vazio e erro.
- Tempo estimado e realizado permanecem conceitos distintos.
- Indicadores como atrasos, cumprimento de prazo e reprovação podem aparecer com estado “em definição”; não inventar porcentagens, metas ou causalidade.

## 6. Administração

![Referência de administração](assets/administration-layout-reference.png)

É visível somente a ADMIN e se limita ao que o domínio autoriza: catálogos globais de Área e Tipo e concessão/revogação auditada do papel ADMIN.

- Área/Tipo pode ser criada, editada, desativada e reativada; não existe exclusão definitiva.
- Classificação inativa continua legível em Processos existentes, mas não pode ser selecionada em novos Processos.
- A alteração de Área/Tipo em um Processo é uma exceção autorizada a ADMIN; isso não concede gestão operacional do Processo de outra pessoa.
- A aba de acessos ADMIN deve impedir a revogação do último ADMIN ativo e registrar autor, usuário afetado, data/hora e operação.

## Padrões compartilhados

- Navegação lateral em desktop; gaveta acessível em telas menores; a central de Processo vira rota própria no mobile.
- Fundo claro, azul-marinho sóbrio, divisórias de 1 px, sem gradientes ou cartões aninhados. Cor nunca é o único meio de comunicar estado.
- Tabelas possuem cabeçalhos reais, alternativas lineares em mobile e suporte a teclado; painéis, menus e diálogos mantêm foco correto.
- Toda mutação possui feedback de andamento, sucesso ou falha. Ações irreversíveis ou que exigem justificativa usam confirmação contextual.
- Rotas protegidas são conveniência de UX; 401/403 devem resultar em mensagens seguras e o backend mantém a decisão final.

## Cobertura antes de implementar

Validar, por tela, contratos de consulta e mutação, paginação/filtros/ordenação, formatos de erro, disponibilidade das métricas e regras de cache. Executar auditoria Lighthouse nas rotas representativas e testes de teclado, leitor de tela e responsividade antes de aceitar a implementação.
