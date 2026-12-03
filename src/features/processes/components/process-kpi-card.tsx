
import type { ReactNode } from "react";
import {
  KpiCard,
  type KpiCardProps,
} from "@/shared/components/kpi-card";

export type ProcessKpiCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  variant?: KpiCardProps["variant"];
};

export function ProcessKpiCard({
  title,
  value,
  description,
  icon,
  variant = "default",
}: ProcessKpiCardProps) {
  return (
    <KpiCard
      title={title}
      value={value}
      description={description}
      icon={icon}
      variant={variant}
    />
  );
}
