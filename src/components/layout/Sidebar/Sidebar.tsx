"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Sidebar.module.scss";
import { SidebarNavItem } from "./SidebarNavItem";
import { footerNavigationItems, navigationItems } from "./navigation";

export function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside className={cn(styles.sidebar, isCollapsed && styles.sidebarCollapsed)}>
            <div className={styles.brand}>
                <span className={styles.brandMark} aria-hidden="true">
                    A
                </span>
                <span className={styles.label}>Admin</span>
                <button
                    type="button"
                    className={styles.collapseButton}
                    onClick={() => setIsCollapsed((current) => !current)}
                    aria-label={isCollapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
                    aria-expanded={!isCollapsed}
                >
                    {isCollapsed ? (
                        <PanelLeftOpen size={18} aria-hidden="true" />
                    ) : (
                        <PanelLeftClose size={18} aria-hidden="true" />
                    )}
                </button>
            </div>

            <nav aria-label="Navegação principal">
                <ul className={styles.list}>
                    {navigationItems.map((item) => (
                        <SidebarNavItem key={item.href} {...item} />
                    ))}
                </ul>
            </nav>

            <nav aria-label="Navegação secundária" className={styles.footerNav}>
                <ul className={styles.list}>
                    {footerNavigationItems.map((item) => (
                        <SidebarNavItem key={item.href} {...item} />
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
