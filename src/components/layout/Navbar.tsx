import { ButtonLink } from "@/components/ui/ButtonLink";
import { navLinks, site } from "@/data/site";
import styles from "./Navbar.module.css";

export function Navbar() {
  return (
    <nav className={styles.navbar} aria-label="Main" data-navbar>
      {navLinks.map(({ label, href }) => (
        <a key={href} className={styles.link} href={href}>
          {label}
        </a>
      ))}
      <div className={styles.action}>
        <ButtonLink href={site.contactUrl}>{site.cta}</ButtonLink>
      </div>
    </nav>
  );
}
