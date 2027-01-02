import Gallery, { type GalleryItem } from "@/features/projects/gallery/Gallery";

// Screenshot row with a caption; a click on a screenshot opens it full screen.
export default function Shots({ items, caption, filled }: { items: GalleryItem[]; caption: string; filled?: boolean }) {
  return (
    <figure className="flex flex-col gap-4">
      <Gallery items={items} filled={filled} />
      <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
