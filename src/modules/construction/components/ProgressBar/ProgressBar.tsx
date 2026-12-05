import styles from "./ProgressBar.module.scss";

type ProgressBarProps = {
    value: number;
    label?: string;
};

export function ProgressBar({ value, label = "Progresso" }: ProgressBarProps) {
    const normalized = Math.min(100, Math.max(0, Math.round(value)));

    return (
        <div className={styles.wrapper}>
            <div
                className={styles.track}
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={normalized}
            >
                <span style={{ width: `${normalized}%` }} />
            </div>
            <strong>{normalized}%</strong>
        </div>
    );
}
