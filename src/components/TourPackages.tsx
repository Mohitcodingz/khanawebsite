import { Link } from 'react-router-dom';
import { FaArrowRightLong } from 'react-icons/fa6';
import { IoLocationSharp } from 'react-icons/io5';
import { IoMdTime } from 'react-icons/io';
import packagesData from '../data/tourPackagesData.json';
import packageBanner from '../assets/packagesBanner.webp';
import safariBanner from '../assets/safariBanner.webp';
import hotelBanner from '../assets/hotelBanner.jpg';

interface TourPackage {
    id: number;
    code: string;
    slug: string;
    title: string;
    shortDuration: string;
    duration: string;
    location: string;
    imageKey: string;
    description: string;
    highlights: string[];
    price?: string;
}

const IMAGE_MAP: Record<string, string> = {
    pkg1: packageBanner,
    pkg2: safariBanner,
    pkg3: hotelBanner,
    pkg4: packageBanner,
};

export default function TourPackages() {
    const packages: TourPackage[] = packagesData.packages;

    return (
        <section className="bg-[#F8F9F1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Heading */}
                <div className="text-center mb-10">
                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0E1612] tracking-tight">
                        {packagesData.heading}
                    </h1>
                    <p className="mt-2 text-sm sm:text-base text-[#5B636A]">
                        {packagesData.subtitle}
                    </p>
                </div>

                {/* 2-Column Horizontal Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {packages.map((pkg) => (
                        <article
                            key={pkg.id}
                            className="bg-white border border-[#D1D5DC] rounded-[12px] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col sm:flex-row"
                        >
                            {/* Left Image */}
                            <div className="relative w-full sm:w-[42%] h-52 sm:h-auto shrink-0">
                                <img
                                    src={IMAGE_MAP[pkg.imageKey] ?? packageBanner}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover"
                                />
                                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#163020]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                                    <span className="text-[#F0B100] font-bold">{pkg.code}</span>
                                    <span aria-hidden="true">•</span>
                                    <span>{pkg.shortDuration}</span>
                                </span>
                            </div>

                            {/* Right Content */}
                            <div className="flex-1 p-5 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0E1612] leading-snug">
                                            {pkg.title}
                                        </h2>
                                        <Link
                                            to={`/tour-packages/${pkg.slug}`}
                                            className="text-xs font-semibold text-[#163020] border-b border-[#F0B100] hover:text-[#C95F47] hover:border-[#C95F47] transition shrink-0"
                                        >
                                            Details
                                        </Link>
                                    </div>

                                    {/* Location Pill */}
                                    <div className="mt-2 inline-flex items-center gap-1.5 bg-[#FEF6D8] text-[#7A4E00] text-[11px] font-semibold px-2.5 py-1 rounded-full">
                                        <IoLocationSharp className="w-3.5 h-3.5 shrink-0" />
                                        <span>{pkg.location}</span>
                                    </div>

                                    {/* Short Description */}
                                    <p className="mt-2.5 text-xs sm:text-[13px] text-[#5B636A] leading-relaxed line-clamp-2">
                                        {pkg.description}
                                    </p>

                                    {/* Highlight Pills */}
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {pkg.highlights.map((item) => (
                                            <span
                                                key={item}
                                                className="inline-flex items-center gap-1.5 bg-[#F8F9F1] border border-[#E5E7EB] text-[#374151] text-[11px] font-medium px-2 py-0.5 rounded-full"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#F0B100]" />
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Row */}
                                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                                    <div>
                                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5B636A]">
                                            {pkg.price ? 'Starts From' : 'Duration'}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-sm sm:text-base font-bold text-[#C95F47]">
                                            {pkg.price ? (
                                                pkg.price
                                            ) : (
                                                <>
                                                    <IoMdTime className="w-4 h-4 shrink-0" />
                                                    <span>{pkg.duration}</span>
                                                </>
                                            )}
                                        </span>
                                    </div>

                                    <Link
                                        to={`/tour-packages/${pkg.slug}`}
                                        className="inline-flex items-center gap-1.5 bg-[#C95F47] hover:bg-[#A94B36] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-[8px] transition shrink-0"
                                    >
                                        <span>View Package</span>
                                        <FaArrowRightLong className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}