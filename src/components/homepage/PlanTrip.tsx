import { FaArrowRightLong } from "react-icons/fa6";
import packageBanner from "../../assets/packagesBanner.webp";
import SafariBanner from "../../assets/safariBanner.webp";
import hotelBanner from '../../assets/hotelBanner.jpg';
interface TripCards {
    id: number;
    img: string;
    head: string;
    para?: string
}

export default function PlanTrip() {
    const Trips: TripCards[] = [
        {
            id: 1,
            img: packageBanner,
            head: "Tour Packages",
            para: "early morning Kanha jeep safari offers a tranquil experience. The ride lasts for around 5 hours, usually from 6:00 am to 11:30 am. Booking for the morning slots is best during t"
        },
        {
            id: 2,
            img: SafariBanner,
            head: "Safari Booking",
            para: "early morning Kanha jeep safari offers a tranquil experience. The ride lasts for around 5 hours, usually from 6:00 am to 11:30 am. Booking for the morning slots is best during t"
        },
        {
            id: 3,
            img: hotelBanner,
            head: "Hotel Booking",
            para: "early morning Kanha jeep safari offers a tranquil experience. The ride lasts for around 5 hours, usually from 6:00 am to 11:30 am. Booking for the morning slots is best during t"
        }
    ]
    return (
        <div>
            <div className="flex flex-col items-center justify-center font-bold py-5 w-full h-auto">
                <h1 className="text-[40px]">Plan Your Kanha Wildlife Trip</h1>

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
                                    <FaArrowRightLong className="    text-[50px] border w-[40px] h-[40px] rounded-[50px] p-3 border-transparent text-[var(--color-forest-900)] bg-[var(--color-terracotta)] cursor-pointer hover:bg-[var(--color-red-hover)] arrowEffect" />
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
