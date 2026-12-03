
import { PageHeader } from "@/shared/components/page-header";
import { EmptyState } from "@/shared/components/empty-state";

export default function PrioritiesPage() {
  return (
    <div className="page-container">
      <PageHeader
        eyebrow="GESTÃO"
        title="Prioridades"
        description="Identifique quais demandas precisam de atenção e organize a execução conforme sua importância."
      />

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Matriz de priorização</h2>
            <p>
              Organize e classifique demandas utilizando critérios
              estruturados de priorização.
            </p>
          </div>

          <span className="data-status-label">
            Em desenvolvimento
          </span>
        </div>

        <EmptyState
          title="Matriz GUT ainda não disponível"
          description="Aqui você poderá avaliar Gravidade, Urgência e Tendência, comparar demandas e identificar a ordem de prioridade."
        />
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Demandas prioritárias</h2>
            <p>
              Acompanhe as demandas que exigem maior atenção.
            </p>
          </div>
        </div>

        <EmptyState
          title="Nenhuma classificação disponível"
          description="As demandas classificadas serão apresentadas aqui após a implementação da priorização."
          variant="compact"
        />
      </section>
    </div>
  );
}
