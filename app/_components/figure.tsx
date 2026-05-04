import Image from "next/image";

export function Figure({
  src,
  alt,
  caption,
  objectPosition = "center",
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  priority?: boolean;
}) {
  return (
    <figure className="my-10">
      <div className="relative w-full max-w-xs mx-auto aspect-[4/5] rounded-md overflow-hidden border border-border">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="320px"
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
