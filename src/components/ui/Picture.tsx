import type { ProjectImage } from "@/types/project";

type PictureProps = {
  image: ProjectImage;
  className?: string;
  /** For the first image on the page: loads right away, ahead of the rest. */
  priority?: boolean;
};

/**
 * The files in /public are already compressed, with a lighter version for
 * phones, so they are served as they are instead of through next/image.
 */
export function Picture({ image, className, priority = false }: PictureProps) {
  const { src, mobileSrc, width, height, alt } = image;

  return (
    <picture className={className}>
      {mobileSrc && <source media="(max-width: 759px)" srcSet={mobileSrc} />}
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
