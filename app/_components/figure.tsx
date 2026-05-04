import Image from "next/image";

type Size = "sm" | "md" | "lg";

const SIZE_CLASS: Record<Size, string> = {
  sm: "max-w-xs", // ~320px — portrait headshots
  md: "max-w-md", // ~448px
  lg: "max-w-2xl", // ~672px — full prose width, good for landscape shots
};

const SIZE_PX: Record<Size, string> = {
  sm: "320px",
  md: "448px",
  lg: "(min-width: 768px) 672px, 100vw",
};

export function Figure({
  src,
  alt,
  caption,
  aspect = "4/5",
  size = "sm",
  objectPosition = "center",
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  /** CSS aspect-ratio. e.g. "4/5" portrait, "4/3" landscape, "16/9" wide */
  aspect?: string;
  size?: Size;
  objectPosition?: string;
  priority?: boolean;
}) {
  return (
    <figure className="my-10">
      <div
        className={`relative w-full ${SIZE_CLASS[size]} mx-auto rounded-md overflow-hidden border border-border`}
        style={{ aspectRatio: aspect.replace("/", " / ") }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={SIZE_PX[size]}
          style={{ objectPosition }}
          className="object-cover"
          priority={priority}
        />
      </div>
      {caption && (
        <figcaption className="font-mono text-xs text-fg-subtle text-center mt-3">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
