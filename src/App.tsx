import { Navigate, Route, Routes } from "react-router-dom"
import Homepage from "./components/homepage/Homepage"
import Navbar from "./components/navbar/Navbar"
import SafariBooking from "./components/SafariBooking"
import TourPackages from "./components/TourPackages"
import HotelInKanha from "./components/HotelInKanha"
import BookingForm from "./shared/BookingForm"
import PayNow from "./components/PayNow"
import ContactUs from "./components/ContactUs"
import Footer from "./components/Footer"
import AboutUS from "./components/AboutUS"
import PrivatePolicy from "./components/PrivatePolicy"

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
        <Route path="/aboutus" element={<AboutUS />} />
        <Route path="/privacyPolicy" element={<PrivatePolicy />} />
        <Route path="*" element={<Navigate to='/' replace />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App