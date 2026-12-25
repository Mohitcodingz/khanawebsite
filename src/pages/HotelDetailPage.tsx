import { useParams } from "react-router-dom";
import { useState } from "react";
import HotelsCard from "../data/HotelsCard.json";

interface RoomType {
  name: string;
  price: string;
  imageSrc: string;
  features?: string[];
}

interface HotelData {
  id: number;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  rating: string | number;
  gate: string;
  amenities?: string[];
  price: string;
  about?: string;
  roomTypes?: RoomType[];
  facilities?: string[];
  smallContent?: string;
}

const hotels = HotelsCard as unknown as HotelData[];

export default function HotelDetailPage() {
  const { id } = useParams();
  const hotel = hotels.find((h) => String(h.id) === id) ?? hotels[0];
  const [showFullReadMore, setShowFullReadMore] = useState(false);

  // Use fields if added to JSON; fallback safe defaults
  const roomTypes = hotel.roomTypes ?? [];
  const facilities: string[] = hotel.facilities ?? hotel.amenities ?? [];
  const about: string =
    hotel.about ??
    `${hotel.title} offers a comfortable stay near ${hotel.gate}.`;
  const smallContent: string =
    hotel.smallContent ??
    "Check-in 2 PM · Check-out 11 AM. Valid ID required. Safari bookings close 24h prior.";

  return (
    <main className="min-h-screen w-full bg-[#F0F2D5]/40 pb-16">
      {/* 1. TOP: IMAGE + BOOKING FORM */}
      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 px-4 pt-6 sm:px-6 lg:grid-cols-3 lg:px-8">
        {/* IMG — 2/3 on desktop */}
        <div className="lg:col-span-2 overflow-hidden rounded-2xl bg-[#14201A] shadow-xs ring-1 ring-[#14201A]/10">
          <img
            src={hotel.imageSrc}
            alt={hotel.imageAlt || hotel.title}
            className="h-64 w-full object-cover sm:h-80 lg:h-[420px]"
          />
        </div>

        {/* FORM — 1/3 on desktop */}
        <aside className="rounded-2xl bg-[#EEF0CF] p-5 shadow-xs ring-1 ring-[#14201A]/10 lg:p-6">
          <div className="flex items-baseline justify-between">
            <p className="text-xs font-semibold tracking-wider text-[#14201A]/60 uppercase">
              Starts from
            </p>
            <span className="text-xs font-medium text-[#0E1612]">
              ★ {hotel.rating}
            </span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#C95F47]">
            {hotel.price}
            <span className="ml-1 font-sans text-xs font-normal text-[#14201A]/70">
              / night
            </span>
          </p>

          <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[11px] font-medium text-[#14201A]/80">Check-in</span>
                <input
                  type="date"
                  className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] focus:border-[#FF5722] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-[#14201A]/80">Check-out</span>
                <input
                  type="date"
                  className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] focus:border-[#FF5722] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[11px] font-medium text-[#14201A]/80">Adults</span>
                <select className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] focus:border-[#FF5722] focus:outline-none">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-[#14201A]/80">Children</span>
                <select className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] focus:border-[#FF5722] focus:outline-none">
                  <option>0</option>
                  <option>1</option>
                  <option>2</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[11px] font-medium text-[#14201A]/80">Full Name</span>
              <input
                type="text"
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] placeholder:text-[#14201A]/40 focus:border-[#FF5722] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium text-[#14201A]/80">Phone / Email</span>
              <input
                type="text"
                placeholder="Contact details"
                className="mt-1 w-full rounded-lg border border-[#14201A]/15 bg-[#F0F2D5] px-2.5 py-1.5 text-xs text-[#0E1612] placeholder:text-[#14201A]/40 focus:border-[#FF5722] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#C95F47] px-4 py-2.5 text-sm font-semibold text-[#F0F2D5] shadow-xs transition-colors hover:bg-[#FF5722] hover:text-white"
            >
              Check Availability
            </button>
          </form>
        </aside>
      </section>

      {/* 2. ABOUT — full-width dark brown band */}
      <section className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14201A] px-5 py-6 text-[#F0F2D5] sm:px-8 sm:py-7">
          <h2 className="font-serif text-lg font-bold sm:text-xl">
            About {hotel.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F0F2D5]/85">
            {about}
          </p>
        </div>
      </section>

      {/* 3. ROOM TYPES — orange blocks */}
      <section className="mx-auto mt-8 w-full max-w-6xl space-y-4 px-4 sm:px-6 lg:px-8">
        {roomTypes.length > 0 ? (
          roomTypes.map((room, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 overflow-hidden rounded-2xl bg-[#FF5722] text-[#F0F2D5] shadow-xs sm:grid-cols-[240px_1fr]"
            >
              <div className="h-44 bg-[#14201A] sm:h-auto">
                <img
                  src={room.imageSrc}
                  alt={room.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold sm:text-xl">
                      Room Type {idx + 1}: {room.name}
                    </h3>
                    <span className="rounded-full bg-[#14201A] px-3 py-1 text-xs font-semibold text-[#F0F2D5]">
                      {room.price}
                    </span>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {room.features?.map((f: string) => (
                      <li
                        key={f}
                        className="rounded-full bg-[#F0F2D5]/20 px-2.5 py-0.5 text-xs font-medium"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4">
                  <button className="rounded-lg bg-[#14201A] px-4 py-2 text-xs font-semibold text-[#F0F2D5] transition-colors hover:bg-[#0E1612]">
                    Select Room
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          [1, 2, 3].map((n) => (
            <div
              key={n}
              className="flex h-36 items-center justify-center rounded-2xl bg-[#FF5722] font-serif text-lg font-bold text-[#F0F2D5]"
            >
              Room Type {n}
            </div>
          ))
        )}
      </section>

      {/* 4. RESORT FACILITIES — 3-col checklist */}
      <section className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-[#14201A]/10 sm:p-7">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#0E1612] sm:text-xl">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C95F47]" />
            Resort Facilities
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((fac) => (
              <li
                key={fac}
                className="flex items-start gap-2 text-xs text-[#14201A] sm:text-sm"
              >
                <span className="mt-0.5 text-[#7AE7A4]">✔</span>
                <span>{fac}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. SMALL CONTENT WITH READ MORE */}
      <section className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 rounded-2xl bg-[#F0F2D5] p-5 ring-1 ring-[#14201A]/10 sm:grid-cols-[1fr_2fr] sm:p-7">
          <h2 className="font-serif text-lg font-bold text-[#0E1612] sm:text-xl">
            Good to Know
            <span className="mt-1 block text-xs font-normal text-[#14201A]/70">
              Policies & small print
            </span>
          </h2>

          <div>
            <p
              className={`text-sm leading-relaxed text-[#14201A]/85 ${
                showFullReadMore ? "" : "line-clamp-3"
              }`}
            >
              {smallContent}
            </p>
            <button
              type="button"
              onClick={() => setShowFullReadMore((v) => !v)}
              className="mt-2 text-xs font-semibold text-[#C95F47] underline-offset-2 hover:underline"
            >
              {showFullReadMore ? "Read less" : "Read more"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}