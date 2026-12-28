import { Hero } from "@/components/hero/Hero";
import { projects } from "@/data/projects";
import { ProjectSection } from "./ProjectSection";
import styles from "./Work.module.css";

/** All the projects. The hero shares its color with the first one. */
export function Work() {
  const [first, ...rest] = projects;

  return (
    <>
      <ProjectSection project={first} priority>
        <Hero />
        <span id="work" className={styles.anchor} />
      </ProjectSection>
      {rest.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}
    </>
  );
}
