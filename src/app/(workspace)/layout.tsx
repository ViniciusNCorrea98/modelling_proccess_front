
import type { ReactNode } from "react";
import { RequireAuth } from "@/features/iam/require-auth";
import { AppShell } from "@/shared/components/app-shell";

type WorkspaceLayoutProps = {
  children: ReactNode;
};

export default function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  return (
    <RequireAuth>
      <AppShell>{children}</AppShell>
    </RequireAuth>
  );
}
