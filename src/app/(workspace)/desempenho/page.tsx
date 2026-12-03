
import { PageHeader } from "@/shared/components/page-header";
import { KpiCard } from "@/shared/components/kpi-card";
import { EmptyState } from "@/shared/components/empty-state";

export default function PerformancePage() {
  return (
    <div className="page-container">
      <PageHeader
        eyebrow="ANÁLISE"
        title="Desempenho"
        description="Acompanhe a evolução dos processos e analise indicadores de desempenho ao longo do tempo."
      />

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Indicadores de desempenho</h2>
            <p>
              Métricas para acompanhar a eficiência da gestão de processos.
            </p>
          </div>

          <span className="data-status-label">
            Aguardando dados
          </span>
        </div>

        <div className="kpi-grid">
          <KpiCard
            title="Tempo médio de conclusão"
            value="—"
            description="Aguardando histórico"
          />

          <KpiCard
            title="Processos atrasados"
            value="—"
            description="Aguardando histórico"
            variant="warning"
          />

          <KpiCard
            title="Taxa de conclusão"
            value="—"
            description="Aguardando histórico"
            variant="success"
          />

          <KpiCard
            title="Processos concluídos"
            value="—"
            description="Aguardando histórico"
            variant="primary"
          />
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Evolução dos processos</h2>
            <p>
              Visualize tendências e mudanças no desempenho ao longo dos períodos.
            </p>
          </div>
        </div>

        <EmptyState
          title="Histórico ainda indisponível"
          description="Os gráficos de evolução serão disponibilizados quando houver dados históricos suficientes."
        />
      </section>
    </div>
  );
}
