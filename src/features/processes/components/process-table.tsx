
import { EmptyState } from "@/shared/components/empty-state";
import {
  ProcessStatus,
  type ProcessStatusType,
} from "./process-status";

export type ProcessTableItem = {
  id: string | number;
  title: string;
  status: ProcessStatusType;
};

export type ProcessTableProps = {
  processes: ProcessTableItem[];
  onSelect?: (process: ProcessTableItem) => void;
};

export function ProcessTable({
  processes,
  onSelect,
}: ProcessTableProps) {
  if (processes.length === 0) {
    return (
      <EmptyState
        title="Nenhum processo encontrado"
        description="Não existem processos para apresentar. Experimente alterar os filtros ou cadastre um novo processo."
        variant="compact"
      />
    );
  }

  return (
    <div className="process-table-container">
      <table className="process-table">
        <thead>
          <tr>
            <th scope="col">Identificação</th>
            <th scope="col">Processo</th>
            <th scope="col">Status</th>
            {onSelect && (
              <th scope="col">
                <span className="sr-only">Ações</span>
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {processes.map((process) => (
            <tr key={process.id}>
              <td className="process-table__id">
                #{process.id}
              </td>

              <td className="process-table__title">
                {process.title}
              </td>

              <td>
                <ProcessStatus status={process.status} />
              </td>

              {onSelect && (
                <td className="process-table__actions">
                  <button
                    type="button"
                    onClick={() => onSelect(process)}
                    aria-label={`Consultar processo ${process.title}`}
                  >
                    Consultar
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
