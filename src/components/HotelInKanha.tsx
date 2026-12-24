import ContextCard, { type HotelCardData } from "../shared/ContextCard";
import hotelsData from "../data/HotelsCard.json";

export default function HotelInKanha() {
  const hotels = hotelsData as HotelCardData[];
  return (
    <section className="min-h-screen w-full bg-[#F0F2D5]/40 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 font-serif text-2xl font-bold text-[#0E1612] sm:text-3xl text-center ">
          Hotels In Kanha
        </h1>
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
          {hotels.map((hotel) => (
            <ContextCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}