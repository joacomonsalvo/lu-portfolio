import { ColorSection } from "@/components/layout/ColorSection";
import { offer } from "@/data/offer";
import { OfferRow } from "./OfferRow";
import styles from "./Offer.module.css";

export function Offer() {
  return (
    <ColorSection
      id="offer"
      ground="#FFFFFF"
      ink="#111111"
      className={styles.offer}
    >
      <h2 className={styles.title}>{offer.title}</h2>
      <OfferRow title="Price">
        <p className={styles.price}>{offer.price}</p>
        <p className={styles.terms}>{offer.terms}</p>
      </OfferRow>
      <OfferRow title="What you get">
        <ul className={styles.deliverables}>
          {offer.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </OfferRow>
      <OfferRow title="How it works">
        <ol className={styles.steps}>
          {offer.steps.map(({ name, text }) => (
            <li key={name}>
              <b>{name}</b>
              {text}
            </li>
          ))}
        </ol>
      </OfferRow>
    </ColorSection>
  );
}
