
import { PageHeader } from "@/shared/components/page-header";
import { KpiCard } from "@/shared/components/kpi-card";
import { EmptyState } from "@/shared/components/empty-state";

export default function OverviewPage() {
  return (
    <div className="page-container">
      <PageHeader
        eyebrow="ACOMPANHAMENTO"
        title="Visão geral"
        description="Acompanhe seus processos, identifique prioridades e mantenha suas atividades organizadas."
      />

      <section className="overview-welcome">
        <div className="overview-welcome-content">
          <span className="overview-label">
            SMART PROCESS MANAGEMENT
          </span>

          <h2>
            Organize seus processos. Priorize o que importa.
          </h2>

          <p>
            Centralize suas demandas, acompanhe prazos e tenha mais
            clareza sobre o que precisa de atenção.
          </p>
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Indicadores gerais</h2>
            <p>Resumo da situação atual dos seus processos.</p>
          </div>

          <span className="data-status-label">
            Aguardando integração
          </span>
        </div>

        <div className="kpi-grid">
          <KpiCard
            title="Total de processos"
            value="—"
            description="Quantidade de processos cadastrados"
            variant="default"
          />

          <KpiCard
            title="Pendentes"
            value="—"
            description="Processos aguardando ação"
            variant="warning"
          />

          <KpiCard
            title="Em andamento"
            value="—"
            description="Processos atualmente em execução"
            variant="primary"
          />

          <KpiCard
            title="Concluídos"
            value="—"
            description="Processos finalizados"
            variant="success"
          />
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Distribuição dos processos</h2>
            <p>
              Visualize como os processos estão distribuídos por situação.
            </p>
          </div>
        </div>

        <EmptyState
          title="Distribuição ainda indisponível"
          description="O gráfico será apresentado quando tivermos acesso aos dados reais e aos estados dos processos."
          variant="compact"
        />
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Atividades recentes</h2>
            <p>
              Acompanhe as últimas movimentações realizadas nos processos.
            </p>
          </div>
        </div>

        <EmptyState
          title="Nenhuma atividade disponível"
          description="O histórico de movimentações será exibido aqui quando a integração com os registros de atividades estiver disponível."
          variant="compact"
        />
      </section>
    </div>
  );
}
