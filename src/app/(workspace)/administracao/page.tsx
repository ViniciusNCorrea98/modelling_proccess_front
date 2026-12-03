
import { PageHeader } from "@/shared/components/page-header";
import { EmptyState } from "@/shared/components/empty-state";

export default function AdministrationPage() {
  return (
    <div className="page-container">
      <PageHeader
        eyebrow="CONFIGURAÇÕES"
        title="Administração"
        description="Gerencie os recursos e as configurações do ambiente de trabalho."
      />

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Gestão de usuários</h2>
            <p>
              Organize os acessos e as responsabilidades dos usuários.
            </p>
          </div>

          <span className="data-status-label">
            Em desenvolvimento
          </span>
        </div>

        <EmptyState
          title="Gestão de usuários ainda não disponível"
          description="Esta área será utilizada para administrar usuários, permissões e responsabilidades."
        />
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h2>Configurações do ambiente</h2>
            <p>
              Centralize as configurações e os parâmetros de utilização.
            </p>
          </div>
        </div>

        <EmptyState
          title="Configurações ainda não disponíveis"
          description="As opções de configuração serão implementadas conforme a evolução dos recursos administrativos."
          variant="compact"
        />
      </section>
    </div>
  );
}
