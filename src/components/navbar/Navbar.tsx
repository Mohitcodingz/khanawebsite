import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <div className="w-full h-auto bg-black text-white flex flex-rows items-center justify-between px-18 py-5"  >
                <img src="src/assets/logo.jpg" alt="logo" className="w-[50px] h-[50px] object-cover" />
                <div className="flex gap-10">
                    <Link to='/'>Homepage </Link>
                    <Link to='/safariBooking'>Safari Booking </Link>
                    <Link to='/tourPackages'>Tour Packages </Link>
                    <Link to='/hotelInKanha'>Hotel in Kanha </Link>
                    <Link to='/PayNow'>Pay Now</Link>
                    <Link to='/ContactUs'>Contact Us </Link>
                </div>
                <Link to='/BookingForm' className="border border-red  p-3 rounded-[10px] hover:bg-red-500" >Book Safari</Link>
            </div>
        </>
    )
}