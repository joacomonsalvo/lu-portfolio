import { Picture } from "@/components/ui/Picture";
import type { ProjectRow } from "@/types/project";
import styles from "./ProjectImages.module.css";

export function ProjectImages({ row }: { row: ProjectRow }) {
  const { layout, images, label } = row;
  // Lets the keyboard scroll the strip.
  const scrollable =
    layout === "strip"
      ? { tabIndex: 0, role: "group", "aria-label": label }
      : undefined;

  return (
    <div className={`${styles.row} ${styles[layout]}`} {...scrollable}>
      {images.map((image) => (
        <Picture key={image.src} image={image} />
      ))}
    </div>
  );
}
