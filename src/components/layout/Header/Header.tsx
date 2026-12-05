import { Bell } from "lucide-react";

import styles from "./Header.module.scss";
import type { HeaderProps } from "./Header.types";
import { ThemeToggle } from "./ThemeToggle/ThemeToggle";
import { UserMenu } from "./UserMenu/UserMenu";

/** Barra do topo da área privada: só monta o layout; cada ação é um componente. */
export function Header({ userName }: HeaderProps) {
    return (
        <header className={styles.header}>
            <div
                className={styles.headerSlot}
                aria-label="Área reservada para filtro ou logotipo"
            />
            <div className={styles.actions}>
                <ThemeToggle />
                <button type="button" className={styles.iconButton} aria-label="Notificações">
                    <Bell size={20} aria-hidden="true" />
                </button>
                <UserMenu userName={userName} />
            </div>
        </header>
    );
}
