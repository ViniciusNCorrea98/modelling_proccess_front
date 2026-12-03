
export type NavigationIcon =
  | "overview"
  | "processes"
  | "priorities"
  | "performance"
  | "administration";

export type NavigationItem = {
  label: string;
  href: string;
  description: string;
  enabled: boolean;
  icon: NavigationIcon;
};

export const navigationItems: NavigationItem[] = [
  {
    label: "Visão geral",
    href: "/visao-geral",
    description: "Resumo da operação",
    enabled: true,
    icon: "overview",
  },
  {
    label: "Processos",
    href: "/processos",
    description: "Gerenciamento de processos",
    enabled: true,
    icon: "processes",
  },
  {
    label: "Prioridades",
    href: "/prioridades",
    description: "Classificação e Matriz GUT",
    enabled: false,
    icon: "priorities",
  },
  {
    label: "Desempenho",
    href: "/desempenho",
    description: "Indicadores e histórico",
    enabled: false,
    icon: "performance",
  },
  {
    label: "Administração",
    href: "/administracao",
    description: "Configurações e cadastros",
    enabled: false,
    icon: "administration",
  },
];
