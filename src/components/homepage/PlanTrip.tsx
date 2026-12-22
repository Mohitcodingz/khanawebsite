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
            path: "/tourPackages"

        },
        {
            id: 2,
            img: SafariBanner,
            head: "Safari Booking",
            para: "Share traveller details, add hotel if needed, and complete secure online payment.",
            path: "/safariBooking"

        },
        {
            id: 3,
            img: hotelBanner,
            head: "Hotel Booking",
            para: "Receive permit confirmation and meet your guide at the gate for an unforgettable ride.",
            path: "/hotelInKanha"

        }
    ]
    return (
        <div>
            <div className="flex flex-col items-center justify-center font-bold py-5 w-full h-auto">
                <h1 className="text-[40px] ">Plan Your Kanha Wildlife Trip</h1>
                <p>Safari permits, tours, and stays — all in one place.</p>
            </div>
            <div className="px-40 py-10 flex gap-30 items-center  justify-center ">
                {
                    Trips.map((e) => (
                        <div key={e.id} className="w-[400px] h-[350px] ">
                            <img src={e.img} alt="packageBanner" className="object-cover w-full h-[200px] rounded-[10px]" />
                            <h1 className="text-[25px] pt-5">{e.head}</h1>
                            <div className="w-full grid grid-cols-[85%_15%]  ">
                                <p>{e.para}</p>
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
