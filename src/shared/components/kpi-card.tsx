
import type { ReactNode } from "react";

export type KpiCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "danger";
};

export function KpiCard({
  title,
  value,
  description,
  icon,
  variant = "default",
}: KpiCardProps) {
  return (
    <article className={`kpi-card kpi-card--${variant}`}>
      <div className="kpi-card__header">
        <span className="kpi-card__title">{title}</span>

        {icon && (
          <span className="kpi-card__icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>

      <div className="kpi-card__value">{value}</div>

      {description && (
        <p className="kpi-card__description">{description}</p>
      )}
    </article>
  );
}
