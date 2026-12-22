import Image, { type ImageProps } from "next/image";

/** Photography at quality 85. Pass eager for the image at the top of a page. */
export function Photo({
  eager,
  alt,
  ...props
}: Omit<ImageProps, "quality" | "loading"> & { eager?: boolean }) {
  return (
    <Image
      alt={alt}
      {...props}
      quality={85}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
