

import type { ReactNode } from "react";

export type FilterBarProps = {
  children: ReactNode;
  actions?: ReactNode;
  description?: string;
};

export function FilterBar({
  children,
  actions,
  description,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Filtros">
      <div className="filter-bar__content">
        {description && (
          <p className="filter-bar__description">{description}</p>
        )}

        <div className="filter-bar__fields">
          {children}
        </div>
      </div>

      {actions && (
        <div className="filter-bar__actions">
          {actions}
        </div>
      )}
    </section>
  );
}
