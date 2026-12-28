import { ColorSection } from "@/components/layout/ColorSection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact, site } from "@/data/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <ColorSection
      id="contact"
      ground="#111111"
      ink="#F4F3F0"
      className={styles.contact}
    >
      <p className={styles.intro}>{contact.intro}</p>
      <div className={styles.action}>
        <ButtonLink href={site.contactUrl} size="large">
          {site.cta}
        </ButtonLink>
      </div>
      <small className={styles.note}>{contact.note}</small>
    </ColorSection>
  );
}
