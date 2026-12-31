import type { StaticImageData } from "next/image";

type RoomProps = {
  small: StaticImageData;
  large: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A rendered 3D room on a transparent background.
 * The site is a static export with no image optimiser, so both widths are
 * prepared ahead of time and offered through srcSet.
 */
export function Room({ small, large, alt, sizes, priority, className }: RoomProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={large.src}
      srcSet={`${small.src} ${small.width}w, ${large.src} ${large.width}w`}
      sizes={sizes}
      width={large.width}
      height={large.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
