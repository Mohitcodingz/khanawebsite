import { Link } from "react-router-dom";

export interface HotelCardData {
  id: number | string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  rating: string;
  starCount: number;
  gate: string;
  description: string;
  amenities: string[];
  price: string;
  href?: string;
}

interface ContextCardProps {
  hotel: HotelCardData;
}

export default function ContextCard({ hotel }: ContextCardProps) {
  const {
    id,
    title,
    imageSrc,
    imageAlt = title,
    rating,
    gate,
    description,
    amenities,
    price,
    href = `/hotels/${id}`,
  } = hotel;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-[#14201A]/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-[#FF5722] has-[a:focus-visible]:outline-[#FF5722] sm:flex-row">
      {/* Left Image Section */}
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#14201A] sm:h-auto sm:w-44 md:w-48">
        <img
          alt={imageAlt}
          src={imageSrc}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Star Badge */}
        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#0E1612]/85 px-2 py-0.5 text-[11px] font-semibold text-[#F0F2D5] shadow-xs backdrop-blur-xs">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3 w-3 text-[#7AE7A4]"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
              clipRule="evenodd"
            />
          </svg>
          <span>{rating}</span>
        </div>
      </div>

      {/* Right Content Section */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          {/* Title — single Link stretched over the entire card */}
          <h3 className="font-serif text-base leading-snug font-bold text-[#0E1612]">
            <Link
              to={href}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {title}
            </Link>
          </h3>

          {/* Gate / Location Pill */}
          <div className="mt-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF0CF]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#14201A] ring-1 ring-[#14201A]/10">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 text-[#C95F47]"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                  clipRule="evenodd"
                />
              </svg>
              {gate}
            </span>
          </div>

          {/* Description */}
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#14201A]/75">
            {description}
          </p>

          {/* Amenities */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {amenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-1 rounded-full bg-[#F0F2D5]/80 px-2 py-0.5 text-[10px] font-medium text-[#14201A] ring-1 ring-[#14201A]/10"
              >
                <span className="text-[#C95F47]" aria-hidden="true">
                  ✦
                </span>
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Price & CTA Box */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#F0F2D5]/60 p-2.5 ring-1 ring-[#14201A]/10">
          <div>
            <p className="text-[9px] font-semibold tracking-wider text-[#14201A]/60 uppercase">
              Starts From
            </p>
            <p className="mt-0.5 font-serif text-sm font-bold text-[#C95F47] sm:text-base">
              {price}
              <span className="ml-1 font-sans text-[10px] font-normal text-[#14201A]/70">
                / night
              </span>
            </p>
          </div>

          <span className="inline-flex items-center justify-center rounded-lg bg-[#C95F47] px-3 py-1.5 text-xs font-semibold text-[#F0F2D5] shadow-xs transition-colors group-hover:bg-[#FF5722] group-hover:text-white">
            Book Now
          </span>
        </div>
      </div>
    </article>
  );
}