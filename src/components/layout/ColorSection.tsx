import type { ReactNode } from "react";
import styles from "./ColorSection.module.css";

type ColorSectionProps = {
  id: string;
  ground: string;
  ink: string;
  className?: string;
  children: ReactNode;
};

/** A section that sets the color of the whole page while it is on screen. */
export function ColorSection({
  id,
  ground,
  ink,
  className,
  children,
}: ColorSectionProps) {
  return (
    <section
      id={id}
      className={[styles.section, className].filter(Boolean).join(" ")}
      data-ground={ground}
      data-ink={ink}
    >
      {children}
      <span className={styles.mark} data-ground-mark aria-hidden="true" />
    </section>
  );
}
