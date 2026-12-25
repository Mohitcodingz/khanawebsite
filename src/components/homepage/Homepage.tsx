import Context from "../context/Context"
import Faq from "../faq/Faq"
import ThingsToDo from "../thingstodo/ThingsToDo"
import BookingProcess from "./BookingProcess"
import PlanTrip from "./PlanTrip"
import homeBanner from "../../assets/homeBanner.jpg";
function Homepage() {
    return (
        <>
            <div className="relative overflow-hidden">
               <img src={homeBanner} alt="Kanha National Park landscape" className="w-full h-[300px] sm:h-[480px] object-cover object-top" />
                <div className="absolute inset-0 flex items-end justify-center bg-black/15 px-4 pb-8 sm:items-center sm:justify-end sm:px-10 sm:pb-0">
                    <div className="w-full text-center text-white sm:max-w-xl sm:text-right">
                        <h1 className="text-2xl sm:text-[30px] font-bold leading-tight">Welcome to Kanha National Park</h1>
                        <p className="mt-2 text-sm sm:text-[19px] leading-relaxed">India&apos;s finest tiger reserve - book jeep safari, tour packages, and forest lodges.</p>
                    </div>
                </div>
            </div>
            <PlanTrip />
            <BookingProcess />
            <ThingsToDo />
            <Context />
            <Faq />
        </>
    )
}
export default Homepage