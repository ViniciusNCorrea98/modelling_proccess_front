
import { EmptyState } from "@/shared/components/empty-state";
import {
  ProcessStatus,
  type ProcessStatusType,
} from "./process-status";

import styles from "./process-table.module.css";

export type ProcessPriorityType =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export type ProcessTableItem = {
  id: string | number;
  title: string;
  status: ProcessStatusType;
  responsible?: string | null;
  priority?: ProcessPriorityType | null;
  dueDate?: string | null;
};

export type ProcessTableProps = {
  processes: ProcessTableItem[];
  onSelect?: (process: ProcessTableItem) => void;
};

const priorityConfig: Record<
  ProcessPriorityType,
  { label: string; variant: string }
> = {
  LOW: {
    label: "Baixa",
    variant: "low",
  },
  MEDIUM: {
    label: "Média",
    variant: "medium",
  },
  HIGH: {
    label: "Alta",
    variant: "high",
  },
  CRITICAL: {
    label: "Crítica",
    variant: "critical",
  },
};

function formatDate(value?: string | null) {
  if (!value) return "—";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("pt-BR").format(date);
}

export function ProcessTable({
  processes,
  onSelect,
}: ProcessTableProps) {
  if (processes.length === 0) {
    return (
      <EmptyState
        title="Nenhum processo disponível"
        description="A listagem será preenchida quando os processos estiverem disponíveis. Você poderá consultar, filtrar e acompanhar suas demandas por aqui."
        variant="compact"
      />
    );
  }

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Identificação</th>
            <th scope="col">Processo</th>
            <th scope="col">Responsável</th>
            <th scope="col">Prioridade</th>
            <th scope="col">Prazo</th>
            <th scope="col">Status</th>

            {onSelect && (
              <th scope="col">
                <span className="sr-only">Ações</span>
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {processes.map((process) => {
            const priority = process.priority
              ? priorityConfig[process.priority]
              : null;

            return (
              <tr key={process.id}>
                <td className={styles.id}>
                  #{process.id}
                </td>

                <td className={styles.title}>
                  {process.title}
                </td>

                <td>{process.responsible || "—"}</td>

                <td>
                  {priority ? (
                    <span
                      className={`${styles.priority} ${styles[`priority--${priority.variant}`]}`}
                    >
                      {priority.label}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>

                <td className={styles.date}>
                  {formatDate(process.dueDate)}
                </td>

                <td>
                  <ProcessStatus status={process.status} />
                </td>

                {onSelect && (
                  <td className={styles.actions}>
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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
