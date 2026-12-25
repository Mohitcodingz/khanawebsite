import { Link } from 'react-router-dom';
import { MdPhone, MdLocationOn } from 'react-icons/md';

import GstPdf from '../assets/gstdestination.pdf';
import GstPreview from '../assets/gstpreview.png';
import Udyam from '../assets/UdaymDestination.pdf';
import UdyamPreview from '../assets/msmepreview.webp';
export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-main max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="site-footer-grid">
                    <div className="site-footer-brand">
                        <div className="flex items-center gap-3 mb-4">
                            {/* GST Certificate Preview */}
                            <a
                                href={GstPdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open GST certificate PDF in a new tab"
                                className="w-[105px] h-[128px] sm:w-[125px] sm:h-[152px] bg-white rounded-lg p-2 flex items-center justify-center overflow-hidden shadow-sm hover:opacity-95 transition"
                            >
                                <img
                                    src={GstPreview}
                                    alt="GST Registration Certificate"
                                    className="w-full h-full object-contain scale-150"
                                />
                            </a>

                            {/* Udyam / MSME Certificate Preview */}
                            <a
                                href={Udyam}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open Udyam certificate PDF in a new tab"
                                className="w-[105px] h-[128px] sm:w-[125px] sm:h-[152px] bg-white rounded-lg p-2 flex items-center justify-center overflow-hidden shadow-sm hover:opacity-95 transition"
                            >
                                <img
                                    src={UdyamPreview}
                                    alt="Udyam MSME Registration Certificate"
                                    className="w-full h-full object-contain scale-150"
                                />
                            </a>
                        </div>
                        <p>
                            Private Safari Booking Assistance Website | We provide safari booking
                            assistance on a commission basis | Not an official website of the
                            Government of Assam or Kanha National Park authorities
                        </p>
                    </div>

                    <nav className="site-footer-section" aria-label="Navigate">
                        <h3>Navigate</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/safari-booking">Online Safari Booking</Link></li>
                            <li><Link to="/tour-packages">Tour Packages</Link></li>
                            <li><Link to="/hotels">Hotels in Kanha</Link></li>
                        </ul>
                    </nav>

                    <section className="site-footer-section" aria-labelledby="footer-contact-heading">
                        <h3 id="footer-contact-heading">Contact</h3>
                        <address className="site-footer-contact">
                            <div className="site-footer-contact-row">
                                <MdPhone aria-hidden="true" size={16} />
                                <div>
                                    <strong>Contact Details</strong>
                                    <div className="site-footer-contact-inline">
                                        <a href="tel:+919286543583">+91- 9286543583</a>
                                    </div>
                                    <div className="site-footer-contact-inline">
                                        <a href="mailto:contact@kanhanationalparkonline.in">
                                            contact@kanhanationalparkonline.in
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="site-footer-contact-row">
                                <MdLocationOn aria-hidden="true" size={16} />
                                <div>
                                    <strong>Address</strong>
                                    <span>
                                        HOUSE NO-C-114-C-51 GALI-B SINGH USMANPUR, USMANPUR DELHI-110053,
                                        Usmanpur, New Delhi, Shahdara, Delhi, 110053
                                    </span>
                                </div>
                            </div>
                        </address>
                    </section>
                </div>
            </div>

            <div className="site-footer-bottom">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        Copyright © {new Date().getFullYear()} DESTINATION TOURISM All Rights Reserved.
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <Link to="/contactUs">Contact Us</Link>
                        <Link to="/aboutUs">About Us</Link>
                        <Link to="/privacyPolicy">Privacy &amp; Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}