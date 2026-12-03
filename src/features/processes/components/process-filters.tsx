
import { FilterBar } from "@/shared/components/filter-bar";
import type { ProcessStatusType } from "./process-status";
import type { ProcessPriorityType } from "./process-table";

export type ProcessStatusFilter = ProcessStatusType | "ALL";
export type ProcessPriorityFilter = ProcessPriorityType | "ALL";

export type ProcessFiltersProps = {
  search: string;
  status: ProcessStatusFilter;
  priority: ProcessPriorityFilter;
  dueDateFrom: string;
  dueDateTo: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProcessStatusFilter) => void;
  onPriorityChange: (value: ProcessPriorityFilter) => void;
  onDueDateFromChange: (value: string) => void;
  onDueDateToChange: (value: string) => void;
  onClear: () => void;
};

export function ProcessFilters({
  search,
  status,
  priority,
  dueDateFrom,
  dueDateTo,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onDueDateFromChange,
  onDueDateToChange,
  onClear,
}: ProcessFiltersProps) {
  return (
    <FilterBar
      description="Localize processos utilizando os filtros disponíveis."
      actions={
        <button type="button" onClick={onClear}>
          Limpar filtros
        </button>
      }
    >
      <label className="filter-field">
        <span>Pesquisar</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar processo..."
          aria-label="Pesquisar processos"
        />
      </label>

      <label className="filter-field">
        <span>Status</span>
        <select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as ProcessStatusFilter)
          }
          aria-label="Filtrar processos por status"
        >
          <option value="ALL">Todos os status</option>
          <option value="PENDING">Pendente</option>
          <option value="IN_PROGRESS">Em andamento</option>
          <option value="COMPLETED">Concluído</option>
          <option value="CANCELLED">Cancelado</option>
          <option value="ON_HOLD">Em espera</option>
        </select>
      </label>

      <label className="filter-field">
        <span>Prioridade</span>
        <select
          value={priority}
          onChange={(event) =>
            onPriorityChange(event.target.value as ProcessPriorityFilter)
          }
          aria-label="Filtrar processos por prioridade"
        >
          <option value="ALL">Todas as prioridades</option>
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
          <option value="CRITICAL">Crítica</option>
        </select>
      </label>

      <label className="filter-field">
        <span>Prazo inicial</span>
        <input
          type="date"
          value={dueDateFrom}
          max={dueDateTo || undefined}
          onChange={(event) => onDueDateFromChange(event.target.value)}
          aria-label="Filtrar a partir do prazo inicial"
        />
      </label>

      <label className="filter-field">
        <span>Prazo final</span>
        <input
          type="date"
          value={dueDateTo}
          min={dueDateFrom || undefined}
          onChange={(event) => onDueDateToChange(event.target.value)}
          aria-label="Filtrar até o prazo final"
        />
      </label>
    </FilterBar>
  );
}
