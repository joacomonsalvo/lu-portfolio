import { Contact } from "@/components/contact/Contact";
import { GroundColor } from "@/components/layout/GroundColor";
import { Navbar } from "@/components/layout/Navbar";
import { Offer } from "@/components/offer/Offer";
import { Work } from "@/components/work/Work";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Work />
        <Offer />
        <Contact />
      </main>
      <GroundColor />
    </>
  );
}
