import { wordmarkPaths } from "./wordmarkPaths";
import styles from "./Wordmark.module.css";

/** The name as artwork: stacked on phones, on one line everywhere else. */
export function Wordmark() {
  return (
    <>
      <svg className={styles.stacked} viewBox="0 0 3008 3863" aria-hidden="true">
        <path d={wordmarkPaths.firstName} />
        <path transform="translate(0 1864)" d={wordmarkPaths.lastName} />
      </svg>
      <svg className={styles.oneLine} viewBox="0 0 6253 1999" aria-hidden="true">
        <path d={wordmarkPaths.oneLine} />
      </svg>
    </>
  );
}
