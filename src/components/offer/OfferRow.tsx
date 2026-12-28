import type { ReactNode } from "react";
import styles from "./OfferRow.module.css";

type OfferRowProps = {
  title: string;
  children: ReactNode;
};

export function OfferRow({ title, children }: OfferRowProps) {
  return (
    <div className={styles.row}>
      <h3 className={styles.title}>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
