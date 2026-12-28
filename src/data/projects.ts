import type { Project } from "@/types/project";

/** Shown on the page in this order. */
export const projects: Project[] = [
  {
    id: "glazed",
    name: "Glazed Summer",
    details: "Packaging, 2026. University project",
    description: "Sun care that looks and smells like candy. A concept collaboration between Vacation and Chupa Chups, made for class and not released by either brand.",
    ground: "#1F57A8",
    ink: "#F5D93D",
    lead: {
      src: "/images/projects/glazed/ad.webp",
      mobileSrc: "/images/projects/glazed/ad-mobile.webp",
      width: 1396,
      height: 784,
      alt: "Glazed Summer campaign: a woman in sunglasses with an orange lollipop beside the sun care line",
    },
    rows: [
      {
        layout: "duo",
        images: [
          {
            src: "/images/projects/glazed/tin.webp",
            mobileSrc: "/images/projects/glazed/tin-mobile.webp",
            width: 1396,
            height: 783,
            alt: "Hands opening the round Glaze Collection tin on the sand",
          },
          {
            src: "/images/projects/glazed/bag.webp",
            mobileSrc: "/images/projects/glazed/bag-mobile.webp",
            width: 1396,
            height: 783,
            alt: "Lip gloss, body cream and body mist standing in a striped beach bag",
          },
        ],
      },
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/glazed/tote.webp",
            mobileSrc: "/images/projects/glazed/tote-mobile.webp",
            width: 1396,
            height: 783,
            alt: "Canvas tote with the Glaze Collection tin against a blue sky",
          },
        ],
      },
    ],
  },
  {
    id: "ctrl-alt-grow",
    name: "Ctrl+Alt+Grow",
    details: "Brand identity, 2025. Client work",
    description: "Identity for an eight-week Saturday program that teaches tech and money to kids and their parents.",
    ground: "#FFAD33",
    ink: "#1B36C9",
    lead: {
      src: "/images/projects/ctrl-alt-grow/hero.webp",
      mobileSrc: "/images/projects/ctrl-alt-grow/hero-mobile.webp",
      width: 1301,
      height: 919,
      alt: "Ctrl alt grow logo over a blue-tinted photo of a child at a computer",
    },
    rows: [
      {
        layout: "pair",
        images: [
          {
            src: "/images/projects/ctrl-alt-grow/poster.webp",
            mobileSrc: "/images/projects/ctrl-alt-grow/poster-mobile.webp",
            width: 692,
            height: 981,
            alt: "Blue and white program poster with illustrated kids",
          },
          {
            src: "/images/projects/ctrl-alt-grow/shirt.webp",
            mobileSrc: "/images/projects/ctrl-alt-grow/shirt-mobile.webp",
            width: 692,
            height: 981,
            alt: "Person seen from behind in a blue Ctrl alt grow T-shirt",
          },
        ],
      },
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/ctrl-alt-grow/cards.webp",
            mobileSrc: "/images/projects/ctrl-alt-grow/cards-mobile.webp",
            width: 1396,
            height: 487,
            alt: "Blue and orange cards beside an orange lanyard",
          },
        ],
      },
    ],
  },
  {
    id: "frame-studio",
    name: "FRAME Studio",
    details: "Branding, 2026. Self-initiated",
    description: "One wordmark, kept small on a blank cover and run full length down a coat.",
    ground: "#F1F0EE",
    ink: "#111111",
    lead: {
      src: "/images/projects/frame-studio/hero.webp",
      mobileSrc: "/images/projects/frame-studio/hero-mobile.webp",
      width: 1301,
      height: 918,
      alt: "FRAME Studio wordmark over a photo of printed lookbook pages coming out of a copier",
    },
    rows: [
      {
        layout: "trio",
        images: [
          {
            src: "/images/projects/frame-studio/walk.webp",
            mobileSrc: "/images/projects/frame-studio/walk-mobile.webp",
            width: 697,
            height: 876,
            alt: "Person in black carrying an oversized white FRAME Studio shopping bag",
          },
          {
            src: "/images/projects/frame-studio/book.webp",
            mobileSrc: "/images/projects/frame-studio/book-mobile.webp",
            width: 697,
            height: 876,
            alt: "White lookbook with a small FRAME Studio wordmark on its cover",
          },
          {
            src: "/images/projects/frame-studio/coat.webp",
            mobileSrc: "/images/projects/frame-studio/coat-mobile.webp",
            width: 520,
            height: 650,
            alt: "Long black coat with the FRAME Studio wordmark printed vertically",
          },
        ],
      },
    ],
  },
  {
    id: "el-topo",
    name: "El Topo Churros",
    details: "Rebranding, 2026. Self-initiated",
    description: "Churro brown, loud yellow and a hand-drawn character mid-bite, carried from the cup to the delivery box.",
    ground: "#34211C",
    ink: "#FFF56B",
    lead: {
      src: "/images/projects/el-topo/hero.webp",
      mobileSrc: "/images/projects/el-topo/hero-mobile.webp",
      width: 1301,
      height: 918,
      alt: "El Topo Churros logo in yellow over a close-up of sugared churros",
    },
    rows: [
      {
        layout: "strip",
        label: "El Topo Churros applications, scrollable",
        images: [
          {
            src: "/images/projects/el-topo/strip.webp",
            width: 1396,
            height: 220,
            alt: "Eight applications: cap, cup, T-shirts, delivery boxes, cone, hoodie and shopping bags",
          },
        ],
      },
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/el-topo/bags.webp",
            mobileSrc: "/images/projects/el-topo/bags-mobile.webp",
            width: 1301,
            height: 919,
            alt: "Logo, churro-eating character and two shopping bags with the dot pattern",
          },
        ],
      },
    ],
  },
  {
    id: "archivo",
    name: "ARCH1VO",
    details: "Branding, 2026. Self-initiated",
    description: "A heavy wordmark that stays recognizable in seven color pairs, so each T-shirt can wear its own.",
    ground: "#F0A3D9",
    ink: "#8E0A1F",
    lead: {
      src: "/images/projects/archivo/tee.webp",
      mobileSrc: "/images/projects/archivo/tee-mobile.webp",
      width: 1300,
      height: 918,
      alt: "Brown T-shirt with the ARCH1VO wordmark in pink",
    },
    rows: [
      {
        layout: "pair",
        images: [
          {
            src: "/images/projects/archivo/pack.webp",
            mobileSrc: "/images/projects/archivo/pack-mobile.webp",
            width: 697,
            height: 876,
            alt: "Compact camera in a black ARCH1VO box on green",
          },
          {
            src: "/images/projects/archivo/colors.webp",
            mobileSrc: "/images/projects/archivo/colors-mobile.webp",
            width: 700,
            height: 876,
            alt: "The ARCH1VO wordmark in seven color combinations",
          },
        ],
      },
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/archivo/people.webp",
            mobileSrc: "/images/projects/archivo/people-mobile.webp",
            width: 1266,
            height: 397,
            alt: "Four people by the sea, each in a different ARCH1VO T-shirt",
          },
        ],
      },
    ],
  },
  {
    id: "lobster-lab",
    name: "Lobster Lab",
    details: "Brand identity, 2025. Self-initiated",
    description: "The goal: a modern coastal restaurant that still honors traditional seafood. The answer: thin capitals crossed by a loose script, in terracotta and ivory.",
    ground: "#BF4219",
    ink: "#F6F1DE",
    lead: {
      src: "/images/projects/lobster-lab/tote.webp",
      mobileSrc: "/images/projects/lobster-lab/tote-mobile.webp",
      width: 1300,
      height: 918,
      alt: "Terracotta Lobster Lab tote bag hanging against a rock wall",
    },
    rows: [
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/lobster-lab/stories.webp",
            mobileSrc: "/images/projects/lobster-lab/stories-mobile.webp",
            width: 1301,
            height: 919,
            alt: "Three Lobster Lab social media stories on terracotta",
          },
        ],
      },
    ],
  },
  {
    id: "wip",
    name: "The WIP Cases",
    details: "Brand identity, 2025. Self-initiated",
    description: "A block-heavy W that works as logo, pattern and packaging for a phone case brand.",
    ground: "#C80000",
    ink: "#FFFFFF",
    lead: {
      src: "/images/projects/wip/phones.webp",
      mobileSrc: "/images/projects/wip/phones-mobile.webp",
      width: 1396,
      height: 693,
      alt: "Five phone screens with WIP campaign pieces in black, white and red",
    },
    rows: [
      {
        layout: "full",
        images: [
          {
            src: "/images/projects/wip/pattern.webp",
            mobileSrc: "/images/projects/wip/pattern-mobile.webp",
            width: 1396,
            height: 390,
            alt: "Oversized red W pattern",
          },
        ],
      },
    ],
  },
  {
    id: "brioche",
    name: "Brioche",
    details: "Brand identity, 2025. Self-initiated",
    description: "The goal: a cozy, modern bakery with classic European roots. The answer: a handwritten name whose B grows into the pattern on every bag, awning and van.",
    ground: "#3563A7",
    ink: "#FFFFFF",
    lead: {
      src: "/images/projects/brioche/truck.webp",
      mobileSrc: "/images/projects/brioche/truck-mobile.webp",
      width: 1301,
      height: 919,
      alt: "Blue Brioche food van with the B pattern on its side",
    },
    rows: [
      {
        layout: "duo",
        images: [
          {
            src: "/images/projects/brioche/bread.webp",
            mobileSrc: "/images/projects/brioche/bread-mobile.webp",
            width: 1300,
            height: 918,
            alt: "Brioche logo in white over freshly baked buns",
          },
          {
            src: "/images/projects/brioche/bags.webp",
            mobileSrc: "/images/projects/brioche/bags-mobile.webp",
            width: 1301,
            height: 919,
            alt: "White and blue Brioche shopping bags",
          },
        ],
      },
    ],
  },
  {
    id: "urbane",
    name: "Urbane",
    details: "Personal project, 2025",
    description: "An imagined streetwear brand from New York, built to hold up on a wrinkled street poster.",
    ground: "#050505",
    ink: "#FFFFFF",
    lead: {
      src: "/images/projects/urbane/poster.webp",
      mobileSrc: "/images/projects/urbane/poster-mobile.webp",
      width: 1300,
      height: 919,
      alt: "Wrinkled street poster with the Urbane symbol and the line Step Strong. Dress urbane.",
    },
    rows: [
      {
        layout: "duo",
        images: [
          {
            src: "/images/projects/urbane/phones.webp",
            mobileSrc: "/images/projects/urbane/phones-mobile.webp",
            width: 1300,
            height: 919,
            alt: "Five phone screens with Urbane street photography",
          },
          {
            src: "/images/projects/urbane/tote.webp",
            mobileSrc: "/images/projects/urbane/tote-mobile.webp",
            width: 1300,
            height: 918,
            alt: "Person in a black hoodie wearing a white Urbane tote bag",
          },
        ],
      },
    ],
  },
];
