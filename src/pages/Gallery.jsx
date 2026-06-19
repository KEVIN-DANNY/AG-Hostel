import { SectionLabel } from "../components/ui";

const images = [
  {
    src: "/images/gallery-room.jpg",
    alt: "Tidy shared bedroom with two single beds and a study desk",
    caption: "Tidy shared bedroom with two single beds and a study desk",
  },
  {
    src: "/images/gallery-dining.jpg",
    alt: "Dining hall with long tables and South Indian meal setup",
    caption: "Dining hall with long tables and South Indian meal setup",
  },
  {
    src: "/images/gallery-study.jpg",
    alt: "Quiet study nook with a desk lamp by the window",
    caption: "Quiet study nook with a desk lamp by the window",
  },
  {
    src: "/images/gallery-entrance.jpg",
    alt: "Welcoming hostel entrance with a marigold garland",
    caption: "Welcoming hostel entrance with a marigold garland",
  },
  {
    src: "/images/gallery-common.jpg",
    alt: "Common sitting room with cushioned chairs and a window",
    caption: "Common sitting room with cushioned chairs and a window",
  },
  {
    src: "/images/gallery-kitchen.jpg",
    alt: "Clean kitchen with fresh vegetables and stainless steel pots",
    caption: "Clean kitchen with fresh vegetables and stainless steel pots",
  },
];

export default function Gallery() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24">
      <SectionLabel>Gallery</SectionLabel>
      <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-4">
        A look around the home.
      </h1>
      <p className="text-muted mt-4 max-w-xl">
        Quiet rooms, warm meals and corners to study or rest. Illustrations of our spaces.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7 mt-10 sm:mt-14">
        {images.map((img) => (
          <figure
            key={img.src}
            className="bg-white border border-ink/10 rounded-2xl overflow-hidden"
          >
            <img src={img.src} alt={img.alt} className="w-full aspect-[4/3] object-cover" />
            <figcaption className="text-xs text-muted px-4 py-4 leading-relaxed">
              {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
