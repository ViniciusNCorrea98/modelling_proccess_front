
import type { ReactNode } from "react";

export type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  variant?: "default" | "compact";
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  variant = "default",
}: EmptyStateProps) {
  return (
    <section
      className={`empty-state empty-state--${variant}`}
      role="status"
    >
      {icon && (
        <div className="empty-state__icon" aria-hidden="true">
          {icon}
        </div>
      )}

      <div className="empty-state__content">
        <h3 className="empty-state__title">{title}</h3>
        <p className="empty-state__description">{description}</p>
      </div>

      {action && (
        <div className="empty-state__action">
          {action}
        </div>
      )}
    </section>
  );
}
