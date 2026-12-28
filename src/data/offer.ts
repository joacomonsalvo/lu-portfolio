import { site } from "./site";

export const offer = {
  title: "Your brand and landing page, ready in 7 days.",
  price: "$497",
  terms: `US dollars, one flat price. $250 books your spot and $247 is due before you receive the files. ${site.availability}.`,
  deliverables: [
    "One logo direction with its variations",
    "Color palette and typefaces",
    "A 6-page mini brand guide",
    "3 applications: profile, cover and business card",
    "A one-page landing in your new brand, built with AI and published on your domain",
    "2 rounds of changes",
  ],
  steps: [
    { name: "Brief", text: "We talk through your business on a call." },
    {
      name: "Proposal",
      text: "You see one direction: logo, colors and type.",
    },
    { name: "Changes", text: "Two rounds to adjust it." },
    { name: "Delivery", text: "Files, guide and landing page." },
  ],
} as const;
