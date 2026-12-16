import { Navigate, Route, Routes } from "react-router-dom"
import Homepage from "./components/homepage/Homepage"
import Navbar from "./components/navbar/Navbar"
import SafariBooking from "./components/SafariBooking"
import TourPackages from "./components/TourPackages"
import HotelInKanha from "./components/HotelInKanha"
import BookingForm from "./shared/BookingForm"
import PayNow from "./components/PayNow"
import ContactUs from "./components/ContactUs"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        {/* <Route path="/health" element={<Health />} /> */}
        <Route path="/safariBooking" element={<SafariBooking />} />
        <Route path="/tourPackages" element={<TourPackages />} />
        <Route path="/hotelInKanha" element={<HotelInKanha />} />
        <Route path="/BookingForm" element={<BookingForm />} />
        <Route path="/PayNow" element={<PayNow />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="*" element={<Navigate to='/' replace />} />
      </Routes>
    </>
  )
}

export default App