import {
    CircleQuestionMark,
    FilePenLine,
    LayoutDashboard,
    PiggyBank,
    Settings,
    type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
    label: string;
    href: string;
    icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Portal Dev", href: "/documentation", icon: FilePenLine },
    { label: "Financeiro", href: "/finance", icon: PiggyBank },
];

export const footerNavigationItems: NavigationItem[] = [
    { label: "Ajuda", href: "/help", icon: CircleQuestionMark },
    { label: "Configurações", href: "/settings", icon: Settings },
];
