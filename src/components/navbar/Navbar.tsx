import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <div className="w-full h-auto bg-white text-black flex flex-rows items-center justify-between px-10 py-2 border-b border-b-red-500"  >
                <img src="src/assets/logo.jpg" alt="logo" className="w-[50px] h-[50px] object-cover rounded-[10px]" />
                <div className="flex gap-10">
                    <Link to='/' className="hover:text-[#C95F47]">Homepage </Link>
                    <Link to='/safariBooking' className="hover:text-[#C95F47]">Safari Booking </Link>
                    <Link to='/tourPackages' className="hover:text-[#C95F47]">Tour Packages </Link>
                    <Link to='/hotelInKanha' className="hover:text-[#C95F47]">Hotel in Kanha </Link>
                    {/* <Link to='/PayNow' className="hover:text-[#C95F47]">Pay Now</Link> */}
                    <Link to='/ContactUs' className="hover:text-[#C95F47]">Contact Us </Link>
                </div>
                <div className="flex flex-rows items-center justify-center gap-[15px] font-bold">
                    <p>+91- 9286543583</p>
                    <Link to='/safariBooking' className="w-auto h-[40px] outline-none  flex items-center justify-center bg-white text-black border border-red  p-3 rounded-[10px] hover:bg-red-500 hover:text-white animate-pulse  bg-red-600 font-semibold  shadow-lg shadow-[#FF5722]-100/50" >Book Safari</Link>
                </div>
            </div>
        </>
    )
}