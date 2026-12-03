
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems, type NavigationIcon } from "@/shared/config/navigation";

function NavigationSvg({ icon }: { icon: NavigationIcon }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "overview":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="5" rx="1.5" />
          <rect x="13" y="10" width="8" height="11" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
        </svg>
      );

    case "processes":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h8M8 13h8M8 17h5" />
        </svg>
      );

    case "priorities":
      return (
        <svg {...common}>
          <path d="M12 3 14.8 9.2 21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8L12 3Z" />
        </svg>
      );

    case "performance":
      return (
        <svg {...common}>
          <path d="M3 3v18h18" />
          <path d="m7 14 4-4 3 3 6-7" />
        </svg>
      );

    case "administration":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z" />
        </svg>
      );
  }
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/visao-geral" className="sidebar-brand">
        <span className="brand-mark" aria-hidden="true">
          SP
        </span>

        <span className="brand-content">
          <strong>Smart Process</strong>
          <span>Management</span>
        </span>
      </Link>

      <div className="sidebar-section">
        <span className="sidebar-section-label">MENU PRINCIPAL</span>

        <nav className="sidebar-navigation" aria-label="Navegação principal">
          {navigationItems.map((item) => {
            const active = pathname === item.href;

            if (!item.enabled) {
              return (
                <div
                  key={item.href}
                  className="sidebar-link sidebar-link-disabled"
                  aria-disabled="true"
                  title="Funcionalidade ainda não disponível"
                >
                  <NavigationSvg icon={item.icon} />

                  <span className="sidebar-link-label">{item.label}</span>

                  <span className="sidebar-coming-soon">Em breve</span>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${active ? "sidebar-link-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <NavigationSvg icon={item.icon} />
                <span className="sidebar-link-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <span className="sidebar-footer-indicator" />
        <span>Ambiente individual</span>
      </div>
    </aside>
  );
}
