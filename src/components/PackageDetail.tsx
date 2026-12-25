import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaPhoneAlt, FaCheck, FaTimes, FaBinoculars } from 'react-icons/fa';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { IoLocationSharp } from 'react-icons/io5';
import { IoMdTime } from 'react-icons/io';

import packagesData from '../data/tourPackagesData.json';
import EnquirySuccessModal from './EnquirySuccessModel';
import packageBanner from '../assets/packagesBanner.webp';
import safariBanner from '../assets/safariBanner.webp';
import hotelBanner from '../assets/hotelBanner.jpg';

interface ItineraryDay {
    day: number;
    title: string;
    imageKey: string;
    tags: string[];
    description: string;
}

interface TourPackageDetail {
    id: number;
    code: string;
    slug: string;
    title: string;
    shortDuration: string;
    duration: string;
    safariCount?: string;
    location: string;
    imageKey: string;
    description: string;
    about?: string;
    highlights: string[];
    price?: string;
    itinerary?: ItineraryDay[];
    inclusions?: string[];
    exclusions?: string[];
    policiesShort?: string;
    policiesFull?: string;
}

interface PackageEnquiryForm {
    firstName: string;
    phone: string;
    email: string;
    travelDate: string;
    travelers: string;
    message: string;
}

const IMAGE_MAP: Record<string, string> = {
    pkg1: packageBanner,
    pkg2: safariBanner,
    pkg3: hotelBanner,
    pkg4: packageBanner,
};

const TRAVELER_OPTIONS = [
    '1 Person',
    '2 Persons',
    '3 Persons',
    '4 Persons',
    '5 Persons',
    '6+ Persons',
];

export default function PackageDetail() {
    const { slug } = useParams<{ slug: string }>();
    const packages: TourPackageDetail[] = packagesData.packages;
    const packageMatch = packages.find((item) => item.slug === slug);
    const pkg = packageMatch
        ? {
            ...packageMatch,
            safariCount:
                packageMatch.safariCount ??
                `${packageMatch.highlights.find((item) => /safari/i.test(item)) ?? 'Jeep Safari'}`,
            about: packageMatch.about ?? packageMatch.description,
            itinerary:
                packageMatch.itinerary ??
                Array.from(
                    { length: Number(packageMatch.shortDuration.match(/(\d+)D/i)?.[1] ?? 1) },
                    (_, index): ItineraryDay => {
                        const day = index + 1;
                        const isLast = day === Number(packageMatch.shortDuration.match(/(\d+)D/i)?.[1] ?? 1);
                        return {
                            day,
                            title: isLast ? 'Safari and departure' : index === 0 ? 'Arrival and safari orientation' : 'Safari and nature exploration',
                            imageKey: packageMatch.imageKey,
                            tags: isLast ? ['Safari', 'Departure'] : ['Safari', 'Wildlife'],
                            description: isLast
                                ? 'Enjoy the final activities before checking out and beginning your onward journey.'
                                : 'Experience Kanha’s forests and wildlife with local coordination and a relaxed resort stay.',
                        };
                    }
                ),
            inclusions: packageMatch.inclusions ?? [
                'Accommodation as per the selected package',
                'Daily meals as mentioned in the itinerary',
                'Assistance for safari arrangements',
                'Local transfers mentioned in the package',
            ],
            exclusions: packageMatch.exclusions ?? [
                'Travel to and from Kanha',
                'Personal expenses',
                'Camera fees and optional activities',
                'Items not mentioned as inclusions',
            ],
            policiesShort:
                packageMatch.policiesShort ??
                'Safari permits and park activities depend on availability and Forest Department rules.',
            policiesFull:
                packageMatch.policiesFull ??
                'Safari permits and park activities depend on availability and Forest Department rules. Cancellations, refunds, permit changes and other terms should be confirmed before booking.',
        }
        : undefined;

    const [showSuccess, setShowSuccess] = useState(false);
    const [expandPolicies, setExpandPolicies] = useState(false);
    const [formData, setFormData] = useState<PackageEnquiryForm>({
        firstName: '',
        phone: '',
        email: '',
        travelDate: '',
        travelers: '2 Persons',
        message: '',
    });

    useEffect(() => {
        window.scrollTo(0, 0);
        const resetPolicies = window.setTimeout(() => setExpandPolicies(false), 0);
        return () => window.clearTimeout(resetPolicies);
    }, [slug]);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Package Enquiry:', {
            packageTitle: pkg?.title,
            packageSlug: pkg?.slug,
            ...formData,
        });
        setShowSuccess(true);
        setFormData({
            firstName: '',
            phone: '',
            email: '',
            travelDate: '',
            travelers: '2 Persons',
            message: '',
        });
    };

    if (!pkg) {
        return (
            <section className="bg-[#F8F9F1] min-h-[70vh] py-16 px-4 flex flex-col items-center justify-center text-center">
                <h1 className="font-serif text-3xl font-bold text-[#0E1612]">
                    Package Not Found
                </h1>
                <p className="mt-2 text-sm text-[#5B636A]">
                    The Kanha tour package you are looking for does not exist.
                </p>
                <Link
                    to="/tour-packages"
                    className="mt-6 inline-flex items-center gap-2 bg-[#C9644A] hover:bg-[#A94B36] text-white text-sm font-semibold px-5 py-2.5 rounded-[8px] transition"
                >
                    <FaArrowLeftLong className="w-3.5 h-3.5" />
                    <span>Back to Tour Packages</span>
                </Link>
            </section>
        );
    }

    return (
        <section className="bg-[#F8F9F1] min-h-screen py-5 sm:py-10 px-3 sm:px-6 text-[#374151]">
            <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6">
                {/* Back Link */}
                <Link
                    to="/tour-packages"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#16261E] hover:text-[#C9644A] transition"
                >
                    <FaArrowLeftLong className="w-3.5 h-3.5" />
                    <span>All Kanha Tour Packages</span>
                </Link>

                {/* SECTION 1: Hero & Sticky Olive-Cream Enquiry Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-5 sm:gap-6 items-start">
                    {/* Left: Title, Pills & Framed Hero Image */}
                    <div className="space-y-4">
                        <div>
                            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#0E1612] tracking-tight leading-tight">
                                {pkg.title}
                            </h1>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <span className="inline-flex max-w-full items-center gap-1.5 bg-[#EEF0CF] text-[#16261E] text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full">
                                    <IoMdTime className="w-3.5 h-3.5 text-[#C9644A]" />
                                    <span className="truncate">{pkg.duration}</span>
                                </span>
                                <span className="inline-flex max-w-full items-center gap-1.5 bg-[#EEF0CF] text-[#16261E] text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full">
                                    <FaBinoculars className="w-3.5 h-3.5 text-[#C9644A]" />
                                    <span className="truncate">{pkg.safariCount}</span>
                                </span>
                                <span className="inline-flex max-w-full items-center gap-1.5 bg-[#FEF6D8] text-[#7A4E00] text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-full">
                                    <IoLocationSharp className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">{pkg.location}</span>
                                </span>
                            </div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden bg-[#16261E] pb-3 shadow-sm">
                            <img
                                src={IMAGE_MAP[pkg.imageKey] ?? packageBanner}
                                alt={pkg.title}
                                className="w-full h-[220px] xs:h-[260px] sm:h-[380px] object-cover"
                            />
                            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[calc(100%-1.5rem)] inline-flex items-center gap-1.5 bg-[#16261E]/90 text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full">
                                <span className="text-[#F0B100] font-bold">{pkg.code}</span>
                                <span aria-hidden="true">•</span>
                                <span className="truncate">{pkg.shortDuration}</span>
                            </span>
                        </div>
                    </div>

                    {/* Right: Sticky Olive-Cream Enquiry Card */}
                    <aside className="w-full min-w-0 bg-[#EEF0CF] border border-[#DCE0B8] rounded-2xl p-4 sm:p-6 lg:sticky lg:top-6">
                        {/* Top Contact / Price Row */}
                        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE0B8]">
                            <a
                                href={packagesData.contactPhoneHref}
                                className="flex min-w-0 items-center gap-2.5 sm:gap-3 group"
                            >
                                <span className="w-10 h-10 rounded-full bg-[#16261E] text-[#F0B100] flex items-center justify-center shrink-0">
                                    <FaPhoneAlt className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#5B636A]">
                                        {pkg.price ? 'Starts From' : 'Call / WhatsApp'}
                                    </span>
                                    <span className="block truncate font-serif text-sm sm:text-lg font-bold text-[#C9644A] group-hover:underline">
                                        {pkg.price ?? packagesData.contactPhone}
                                    </span>
                                </div>
                            </a>

                            <span className="bg-[#16261E] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0">
                                {pkg.shortDuration}
                            </span>
                        </div>

                        <h2 className="font-serif text-xl font-bold text-[#0E1612] mt-4 mb-3">
                            Enquire About This Package
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className="w-full rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] placeholder:text-slate-400 focus:outline-none focus:border-[#16261E]"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                        Phone / Mobile *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Mobile number"
                                        className="w-full min-w-0 rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] placeholder:text-slate-400 focus:outline-none focus:border-[#16261E]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email address"
                                        className="w-full min-w-0 rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] placeholder:text-slate-400 focus:outline-none focus:border-[#16261E]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                        Travel Date
                                    </label>
                                    <input
                                        type="date"
                                        name="travelDate"
                                        value={formData.travelDate}
                                        onChange={handleChange}
                                        className="w-full min-w-0 rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] focus:outline-none focus:border-[#16261E]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                        Travelers
                                    </label>
                                    <select
                                        name="travelers"
                                        value={formData.travelers}
                                        onChange={handleChange}
                                        className="w-full min-w-0 rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] focus:outline-none focus:border-[#16261E]"
                                    >
                                        {TRAVELER_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#16261E] mb-1">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    rows={3}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Preferred gate, safari zone, or hotel category..."
                                    className="w-full rounded-lg border border-[#D1D5DC] bg-[#F8F9F1]/90 px-3 py-2 text-base sm:text-sm text-[#0E1612] placeholder:text-slate-400 focus:outline-none focus:border-[#16261E]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#C9644A] hover:bg-[#A94B36] text-white font-semibold text-sm py-2.5 px-4 rounded-lg transition cursor-pointer"
                            >
                                Send Package Enquiry
                            </button>
                        </form>
                    </aside>
                </div>

                {/* SECTION 2: Dark Forest Overview Banner */}
                <div className="bg-[#16261E] text-white rounded-2xl px-4 sm:px-8 py-5 sm:py-7">
                    <h2 className="font-serif text-lg sm:text-2xl font-bold leading-tight">
                        About {pkg.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                        {pkg.about}
                    </p>
                </div>

                {/* SECTION 3: Day-by-Day Itinerary */}
                <div className="space-y-4 pt-2">
                    <div>
                        <span className="block text-[11px] font-bold uppercase tracking-widest text-[#5B636A]">
                            Day By Day
                        </span>
                        <h2 className="mt-1 flex items-center gap-2.5 font-serif text-xl sm:text-3xl font-bold text-[#0E1612] leading-tight">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C9644A] shrink-0" />
                            <span>Day-by-Day Itinerary</span>
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {pkg.itinerary.map((item) => (
                            <article
                                key={item.day}
                                className="bg-white border border-[#D1D5DC] rounded-2xl overflow-hidden flex flex-col md:flex-row"
                            >
                                <div className="w-full md:w-[270px] h-48 md:h-auto shrink-0">
                                    <img
                                        src={IMAGE_MAP[item.imageKey] ?? packageBanner}
                                        alt={`Day ${item.day} - ${item.title}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex-1 p-4 sm:p-6 flex flex-col justify-center">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="inline-flex items-center bg-[#16261E] text-[#F0B100] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shrink-0">
                                            Day {item.day}
                                        </span>
                                        <h3 className="font-serif text-base sm:text-xl font-bold text-[#0E1612]">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                                        {item.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center gap-1.5 bg-[#F8F9F1] border border-[#E5E7EB] text-[#374151] text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#F0B100]" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* SECTION 4: What's Covered (Inclusions & Exclusions) */}
                <div className="bg-white border border-[#D1D5DC] rounded-2xl p-4 sm:p-8">
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-[#5B636A]">
                        Package Overview
                    </span>
                    <h2 className="mt-1 flex items-center gap-2.5 font-serif text-xl sm:text-3xl font-bold text-[#0E1612] mb-5 sm:mb-6">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C9644A] shrink-0" />
                        <span>What&apos;s Covered</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Inclusions */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-9 h-9 rounded-lg bg-[#E8F2E8] text-[#2E7D32] flex items-center justify-center shrink-0">
                                    <FaCheck className="w-4 h-4" />
                                </span>
                                <h3 className="font-serif text-xl font-bold text-[#0E1612]">
                                    Inclusions
                                </h3>
                            </div>
                            <ul className="space-y-2.5 text-sm text-[#374151]">
                                {pkg.inclusions.map((inc) => (
                                    <li key={inc} className="flex items-start gap-2.5">
                                        <FaCheck className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-1" />
                                        <span>{inc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Exclusions */}
                        <div className="md:border-l md:border-slate-200 md:pl-8">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-9 h-9 rounded-lg bg-[#F8E7E4] text-[#C94A38] flex items-center justify-center shrink-0">
                                    <FaTimes className="w-4 h-4" />
                                </span>
                                <h3 className="font-serif text-xl font-bold text-[#0E1612]">
                                    Exclusions
                                </h3>
                            </div>
                            <ul className="space-y-2.5 text-sm text-[#374151]">
                                {pkg.exclusions.map((exc) => (
                                    <li key={exc} className="flex items-start gap-2.5">
                                        <FaTimes className="w-3.5 h-3.5 text-[#C94A38] shrink-0 mt-1" />
                                        <span>{exc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* SECTION 5: Good to Know Strip */}
                <div className="bg-[#EEF0CF] border border-[#DCE0B8] rounded-2xl p-4 sm:p-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 items-start">
                    <div>
                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1612]">
                            Good to Know
                        </h2>
                        <p className="text-xs text-[#5B636A] mt-1">
                            Policies &amp; small print
                        </p>
                    </div>

                    <div className="text-sm text-[#374151] leading-relaxed">
                        <p>{expandPolicies ? pkg.policiesFull : pkg.policiesShort}</p>
                        <button
                            type="button"
                            onClick={() => setExpandPolicies((prev) => !prev)}
                            className="mt-2.5 text-xs font-bold text-[#C9644A] hover:text-[#A94B36] cursor-pointer"
                        >
                            {expandPolicies ? 'Show less' : 'Read more'}
                        </button>
                    </div>
                </div>
            </div>

            <EnquirySuccessModal
                isOpen={showSuccess}
                onClose={() => setShowSuccess(false)}
            />
        </section>
    );
}