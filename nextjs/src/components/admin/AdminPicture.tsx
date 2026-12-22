import type { ImageProps } from "next/image";
import { Photo } from "@/components/ui/Photo";

/** A preview in the admin. Files just picked from the computer (blob: addresses) skip image optimization. */
export function AdminPicture({
  src,
  ...props
}: Omit<ImageProps, "src" | "alt" | "loading"> & { src: string }) {
  return <Photo src={src} alt="" unoptimized={src.startsWith("blob:")} {...props} />;
}
