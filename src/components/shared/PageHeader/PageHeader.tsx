import type { ReactNode } from "react";

import styles from "./PageHeader.module.scss";

type PageHeaderProps = {
    title: string;
    description?: string;
    badge?: ReactNode;
    /** Ação principal da página (ex.: botão "Novo projeto"). */
    action?: ReactNode;
};

export function PageHeader({ title, description, badge, action }: PageHeaderProps) {
    return (
        <div className={styles.header}>
            <div className={styles.text}>
                <h1>
                    {title}
                    {badge}
                </h1>
                {description && <p>{description}</p>}
            </div>
            {action}
        </div>
    );
}
