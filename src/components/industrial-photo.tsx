import Image from "next/image";
import type { IndustrialPhotoSource } from "@/content/industrial";

export function IndustrialPhoto({ photo, sizes, priority = false }: { photo: IndustrialPhotoSource; sizes: string; priority?: boolean }) {
  const path = `/images/editorial/${photo.file}`;
  return <picture>
    <source type="image/webp" srcSet={photo.widths.map((width) => `${path}-${width}.webp ${width}w`).join(", ")} sizes={sizes} />
    <Image
      src={`${path}-${photo.width}.webp`}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  </picture>;
}
