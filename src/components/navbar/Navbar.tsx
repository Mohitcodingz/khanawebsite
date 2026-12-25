import { Link } from "react-router-dom";
import logo from "../../assets/logo.jpg";

export default function Navbar() {
    return (
        <header className="w-full bg-white text-black border-b border-red-500">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6">
                <Link to="/" aria-label="Homepage" className="shrink-0">
                    <img src={logo} alt="Kanha National Park" className="h-11 w-11 object-cover rounded-[10px]" />
                </Link>
                <div className="hidden items-center gap-5 text-sm lg:flex">
                    <Link to="/" className="hover:text-[#C95F47]">Homepage</Link>
                    <Link to="/safari-booking" className="hover:text-[#C95F47]">Safari Booking</Link>
                    <Link to="/tour-packages" className="hover:text-[#C95F47]">Tour Packages</Link>
                    <Link to="/hotels" className="hover:text-[#C95F47]">Hotel in Kanha</Link>
                    <Link to="/contactUs" className="hover:text-[#C95F47]">Contact Us</Link>
                </div>
                <div className="flex items-center justify-end gap-2 font-bold">
                    <a href="tel:+919286543583" className="hidden text-xs md:block">+91- 9286543583</a>
                    <Link to="/safari-booking" className="flex h-10 items-center justify-center rounded-[10px] bg-red-600 px-3 text-xs text-white shadow-lg sm:px-4 sm:text-sm">
                        Book Safari
                    </Link>
                </div>
            </div>
            <nav aria-label="Mobile navigation" className="flex gap-5 overflow-x-auto border-t border-slate-100 px-3 py-2 text-xs whitespace-nowrap lg:hidden">
                <Link to="/" className="hover:text-[#C95F47]">Homepage</Link>
                <Link to="/safari-booking" className="hover:text-[#C95F47]">Safari Booking</Link>
                <Link to="/tour-packages" className="hover:text-[#C95F47]">Tour Packages</Link>
                <Link to="/hotels" className="hover:text-[#C95F47]">Hotels</Link>
                <Link to="/contactUs" className="hover:text-[#C95F47]">Contact Us</Link>
            </nav>
        </header>
    )
}