import { site } from "@/data/site";
import { Wordmark } from "./Wordmark";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <header className={styles.hero}>
      <h1>
        <span className="visually-hidden">{site.name}</span>
        <Wordmark />
      </h1>
      <p className={styles.meta}>
        <span>{site.role}</span>
        <span>{site.availability}</span>
      </p>
    </header>
  );
}
