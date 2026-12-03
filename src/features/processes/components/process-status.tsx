
export type ProcessStatusType =
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "ON_HOLD";

type ProcessStatusProps = {
  status: ProcessStatusType;
};

const statusConfig: Record<
  ProcessStatusType,
  { label: string; variant: string }
> = {
  PENDING: {
    label: "Pendente",
    variant: "pending",
  },
  IN_PROGRESS: {
    label: "Em andamento",
    variant: "progress",
  },
  COMPLETED: {
    label: "Concluído",
    variant: "success",
  },
  CANCELLED: {
    label: "Cancelado",
    variant: "danger",
  },
  ON_HOLD: {
    label: "Em espera",
    variant: "neutral",
  },
};

export function ProcessStatus({ status }: ProcessStatusProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`process-status process-status--${config.variant}`}
    >
      <span
        className="process-status__indicator"
        aria-hidden="true"
      />

      {config.label}
    </span>
  );
}
