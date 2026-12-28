import type { CSSProperties, ReactNode } from "react";
import { ColorSection } from "@/components/layout/ColorSection";
import { Picture } from "@/components/ui/Picture";
import type { Project } from "@/types/project";
import { ProjectImages } from "./ProjectImages";
import styles from "./ProjectSection.module.css";

type ProjectSectionProps = {
  project: Project;
  /** Loads the lead image first. */
  priority?: boolean;
  /** Shown above the project, on the same color. */
  children?: ReactNode;
};

export function ProjectSection({
  project,
  priority,
  children,
}: ProjectSectionProps) {
  const { id, name, details, description, ground, ink, lead, rows } = project;
  const leadStyle = { "--ratio": lead.width / lead.height } as CSSProperties;

  return (
    <ColorSection id={id} ground={ground} ink={ink} className={styles.project}>
      {children}
      <div className={styles.lead} style={leadStyle}>
        <Picture image={lead} className={styles.cover} priority={priority} />
        <div className={styles.caption}>
          <h2>{name}</h2>
          <p>{details}</p>
          <p>{description}</p>
        </div>
      </div>
      {rows.map((row) => (
        <ProjectImages key={row.images[0].src} row={row} />
      ))}
    </ColorSection>
  );
}
