import Image from "next/image";

const galleryImages = [
  {
    src: "/images/academy-building-signage.webp",
    alt: "7 Days Academy signage on the academy building in Khammam",
    width: 1920,
    height: 888,
    className: "sm:col-span-2",
  },
  {
    src: "/images/academy-building.webp",
    alt: "Exterior view of the building where 7 Days Academy is located in Khammam",
    width: 765,
    height: 1020,
    className: "sm:row-span-2",
  },
  {
    src: "/images/academy-study-hall.webp",
    alt: "Students studying in the academy study hall",
    width: 192,
    height: 144,
    className: "",
  },
  {
    src: "/images/academy-study-hall-detail.webp",
    alt: "Study desk and seating detail inside the academy study hall",
    width: 108,
    height: 108,
    className: "",
  },
];

export function AcademyGallery() {
  return (
    <div className="grid auto-rows-[150px] gap-4 sm:grid-cols-3 sm:auto-rows-[180px]">
      {galleryImages.map((image, index) => (
        <figure key={image.src} className={`group relative overflow-hidden rounded-2xl border border-line bg-[#eaf0f8] ${image.className}`}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-navy/90 px-3 py-2 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
            Photo {index + 1}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
