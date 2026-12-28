import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  size?: "small" | "large";
  children: ReactNode;
};

export function ButtonLink({ href, size = "small", children }: ButtonLinkProps) {
  return (
    <a className={`${styles.button} ${styles[size]}`} href={href}>
      {children}
    </a>
  );
}
