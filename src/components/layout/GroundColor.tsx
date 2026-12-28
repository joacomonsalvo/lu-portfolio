"use client";

import { useGroundColor } from "@/hooks/useGroundColor";

/** Client-side piece of the page color. Renders nothing. */
export function GroundColor() {
  useGroundColor();
  return null;
}
