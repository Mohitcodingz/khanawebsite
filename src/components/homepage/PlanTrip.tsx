import { FaArrowRightLong } from "react-icons/fa6";
import packageBanner from "../../assets/packagesBanner.webp";
import SafariBanner from "../../assets/safariBanner.webp";
import hotelBanner from '../../assets/hotelBanner.jpg';
import { Link } from "react-router-dom";

interface TripCards {
    id: number;
    img: string;
    head: string;
    para?: string;
    path: string;
}

export default function PlanTrip() {
    const Trips: TripCards[] = [
        {
            id: 1,
            img: packageBanner,
            head: "Tour Packages",
            para: "Select Kisli, Mukki, Sarhi, or Kanha core zone and your preferred safari slot.",
            path: "/tour-packages"
        },
        {
            id: 2,
            img: SafariBanner,
            head: "Safari Booking",
            para: "Share traveller details, add hotel if needed, and complete secure online payment.",
            path: "/safari-booking"
        },
        {
            id: 3,
            img: hotelBanner,
            head: "Hotel Booking",
            para: "Receive permit confirmation and meet your guide at the gate for an unforgettable ride.",
            path: "/hotels"

        }
    ]
    return (
        <div>
            <div className="flex flex-col items-center justify-center text-center font-bold px-4 py-5 w-full h-auto">
                <h1 className="text-2xl sm:text-[40px] leading-tight">Plan Your Kanha Wildlife Trip</h1>
                <p className="mt-2 text-sm sm:text-base font-normal">Safari permits, tours, and stays — all in one place.</p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 md:grid-cols-3 sm:py-10">
                {
                    Trips.map((e) => (
                        <div key={e.id} className="w-full min-w-0">
                            <img src={e.img} alt={e.head} className="object-cover w-full h-[200px] rounded-[10px]" />
                            <h2 className="text-xl sm:text-[25px] pt-4">{e.head}</h2>
                            <div className="w-full grid grid-cols-[1fr_auto] gap-3">
                                <p className="text-sm leading-relaxed">{e.para}</p>
                                <div className="w-full h-full items flex items-end justify-end">
                                    <Link to={e.path} className="cursor-pointer">
                                        <FaArrowRightLong className="text-[50px] border w-[40px] h-[40px] rounded-[50px] p-3 border-transparent text-white bg-[var(--color-terracotta)] cursor-pointer hover:bg-[var(--color-red-hover)] arrowEffect" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
