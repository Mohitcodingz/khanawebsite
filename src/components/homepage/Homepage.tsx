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
               <img src={homeBanner} alt="Kanha National Park landscape"   className=" w-full  h-[480px] object-cover  object-top" />
                <div className="w-full h-full">
                    <h1 className="absolute flex  items-center justify-end inset-0 text-white mb-20 mr-70 text-[30px]">Welcome to Kanha National Park</h1>
                    <br />
                    <p className="absolute flex items-center justify-end inset-0  text-white mr-16 text-[19px]">India's finest tiger reserve - book jeep safari, tour packages , and forest lodges.</p>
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