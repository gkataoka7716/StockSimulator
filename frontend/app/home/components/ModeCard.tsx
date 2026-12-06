import Link from "next/link";
import styles from "./ModeCard.module.css";

type ModeCardProps = {
  icon: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
  variant: "random" | "manual";
};

export default function ModeCard({
  icon,
  title,
  description,
  href,
  actionLabel,
  variant,
}: ModeCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <div className={styles.content}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link
        className={`${styles.action} ${styles[variant]}`}
        href={href}
      >
        {actionLabel}
      </Link>
    </article>
  );
}
