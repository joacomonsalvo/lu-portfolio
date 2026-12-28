export type ProjectImage = {
  src: string;
  /** Lighter version, served below 760px. */
  mobileSrc?: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * full: one image. duo: two landscape images. pair: two 4:5 images.
 * trio: three 4:5 images. strip: one long image that scrolls sideways on phones.
 */
export type RowLayout = "full" | "duo" | "pair" | "trio" | "strip";

export type ProjectRow = {
  layout: RowLayout;
  images: ProjectImage[];
  /** Accessible name of the scrollable area. Used by "strip". */
  label?: string;
};

export type Project = {
  id: string;
  name: string;
  details: string;
  description: string;
  /** Page background while the project is on screen. */
  ground: string;
  /** Text color while the project is on screen. */
  ink: string;
  lead: ProjectImage;
  rows: ProjectRow[];
};
