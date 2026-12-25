import { Navigate, Route, Routes } from "react-router-dom";
import Homepage from "./components/homepage/Homepage";
import Navbar from "./components/navbar/Navbar";
import SafariBooking from "./components/SafariBooking";
import TourPackages from "./components/TourPackages";
import HotelInKanha from "./components/HotelInKanha";
// import PayNow from "./components/PayNow";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import AboutUS from "./components/AboutUS";
import PrivatePolicy from "./components/PrivatePolicy";
import HotelDetailPage from "./pages/HotelDetailPage";
import PackageDetail from "./components/PackageDetail";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/safari-booking" element={<SafariBooking />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/tour-packages/:slug" element={<PackageDetail />} />
        <Route path="/hotels" element={<HotelInKanha />} />
        <Route path="/hotels/:id" element={<HotelDetailPage />} />
        {/* <Route path="/pay-now" element={<PayNow />} /> */}
        <Route path="/contactUs" element={<ContactUs />} />
        <Route path="/aboutUs" element={<AboutUS />} />
        <Route path="/privacyPolicy" element={<PrivatePolicy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;