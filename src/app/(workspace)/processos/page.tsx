"use client";

import { useState } from "react";

import { PageHeader } from "@/shared/components/page-header";
import { KpiCard } from "@/shared/components/kpi-card";

import {
  ProcessFilters,
  type ProcessPriorityFilter,
  type ProcessStatusFilter,
} from "@/features/processes/components/process-filters";
import { ProcessTable } from "@/features/processes/components/process-table";

export default function ProcessesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProcessStatusFilter>("ALL");
  const [priority, setPriority] = useState<ProcessPriorityFilter>("ALL");
  const [dueDateFrom, setDueDateFrom] = useState("");
  const [dueDateTo, setDueDateTo] = useState("");

  function clearFilters() {
    setSearch("");
    setStatus("ALL");
    setPriority("ALL");
    setDueDateFrom("");
    setDueDateTo("");
  }

  return (
    <div className="page-container">
      <PageHeader
        eyebrow="GESTÃO"
        title="Processos"
        description="Gerencie, acompanhe e organize seus processos em um único lugar."
        actions={
          <button
            type="button"
            className="primary-button"
            disabled
            title="Disponível após a integração com o back-end."
          >
            Novo processo
          </button>
        }
      />

      <section className="process-kpi-grid" aria-label="Indicadores de processos">
        <KpiCard
          title="Total de processos"
          value="—"
          description="Aguardando integração"
          variant="default"
        />

        <KpiCard
          title="Pendentes"
          value="—"
          description="Aguardando integração"
          variant="warning"
        />

        <KpiCard
          title="Em andamento"
          value="—"
          description="Aguardando integração"
          variant="primary"
        />

        <KpiCard
          title="Concluídos"
          value="—"
          description="Aguardando integração"
          variant="success"
        />
      </section>

      <section className="process-list-section">
        <div className="section-heading">
          <div>
            <h2>Todos os processos</h2>
            <p>Consulte e acompanhe os processos cadastrados.</p>
          </div>

          <span className="data-status-label">Integração pendente</span>
        </div>

        <ProcessFilters
          search={search}
          status={status}
          priority={priority}
          dueDateFrom={dueDateFrom}
          dueDateTo={dueDateTo}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onPriorityChange={setPriority}
          onDueDateFromChange={setDueDateFrom}
          onDueDateToChange={setDueDateTo}
          onClear={clearFilters}
        />

        <ProcessTable processes={[]} />
      </section>
    </div>
  );
}
