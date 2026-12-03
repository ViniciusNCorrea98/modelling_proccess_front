
import { FilterBar } from "@/shared/components/filter-bar";
import type { ProcessStatusType } from "./process-status";

export type ProcessStatusFilter = ProcessStatusType | "ALL";

export type ProcessFiltersProps = {
  search: string;
  status: ProcessStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProcessStatusFilter) => void;
  onClear: () => void;
};

export function ProcessFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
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
    </FilterBar>
  );
}
