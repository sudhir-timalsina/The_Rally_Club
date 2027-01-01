import Image from "next/image";
import { GALLERY_PHOTOS } from "@/lib/gallery";

/**
 * Masonry collage: every photo keeps its own shape, so nobody gets cropped
 * out. Photos come from lib/gallery.ts.
 */
export function PhotoCollage() {
  return (
    <ul className="columns-2 gap-2 sm:gap-3 md:columns-3 lg:columns-4">
      {GALLERY_PHOTOS.map((photo) => (
        <li key={photo.src} className="mb-2 break-inside-avoid overflow-hidden rounded-sm bg-beige sm:mb-3">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="h-auto w-full"
          />
        </li>
      ))}
    </ul>
  );
}
