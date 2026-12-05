import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "secondary" | "danger" | "soft";
export type ButtonSize = "1" | "3";

/** Classes do botão, para reutilizar em <Link> com aparência de botão. */
export function buttonClassName(
    variant: ButtonVariant = "primary",
    className?: string,
    size?: ButtonSize,
) {
    return cn(styles.button, styles[variant], size && styles[`size${size}`], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({
    variant = "primary",
    size,
    className,
    type = "button",
    ...props
}: ButtonProps) {
    return <button type={type} className={buttonClassName(variant, className, size)} {...props} />;
}
