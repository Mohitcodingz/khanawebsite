import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
    FaChevronLeft,
    FaChevronRight,
    FaInfoCircle,
    FaSun,
    FaMoon,
    FaCalendarCheck,
} from 'react-icons/fa';

import safariData from '../data/safariBookingData.json';
import EnquirySuccessModal from './EnquirySuccessModel';

type VehicleType = keyof typeof safariData.zonesByVehicle;

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

const getTodayMidnight = () => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

const formatISO = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
    ).padStart(2, '0')}`;

export default function SafariBookingProcedure() {
    const today = useMemo(() => getTodayMidnight(), []);
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth());
    const [selectedDate, setSelectedDate] = useState(today);
    const [showSuccess, setShowSuccess] = useState(false);

    const [formData, setFormData] = useState({
        vehicle: 'Jeep Safari' as VehicleType,
        zone: safariData.zonesByVehicle['Jeep Safari'][0],
        timingSlot: safariData.slotsByVehicle['Jeep Safari'][0],
        persons: safariData.personOptions[1],
        name: '',
        phone: '',
        email: '',
    });

    const cells = useMemo(() => {
        const startDay = new Date(viewYear, viewMonth, 1).getDay();
        const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
        return [
            ...Array<null>(startDay).fill(null),
            ...Array.from({ length: totalDays }, (_, i) => i + 1),
        ];
    }, [viewYear, viewMonth]);

    const isPrevDisabled =
        viewYear === today.getFullYear() && viewMonth === today.getMonth();

    const shiftMonth = (dir: -1 | 1) => {
        if (dir === -1 && isPrevDisabled) return;
        const next = new Date(viewYear, viewMonth + dir, 1);
        setViewYear(next.getFullYear());
        setViewMonth(next.getMonth());
    };

    const handleVehicleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const vehicle = e.target.value as VehicleType;
        setFormData((prev) => ({
            ...prev,
            vehicle,
            zone: safariData.zonesByVehicle[vehicle][0],
            timingSlot: safariData.slotsByVehicle[vehicle][0],
        }));
    };

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log({ ...formData, date: formatISO(selectedDate) });
        setShowSuccess(true);
        setFormData((prev) => ({ ...prev, name: '', phone: '', email: '' }));
    };

    const selectedISO = formatISO(selectedDate);
    const { kanhaSafari } = safariData;

    return (
        <section className="bg-[#f7f8f4] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-slate-800">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-center text-2xl sm:text-4xl font-extrabold text-[#0E1612] tracking-tight mb-8 sm:mb-10">
                    {safariData.title}
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
                    {/* LEFT: Kanha Pricing & Guidelines */}
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-5">
                        <h2 className="font-serif text-2xl sm:text-[28px] font-bold text-[#14201a] leading-tight">
                            {kanhaSafari.heading}
                        </h2>

                        {/* Dark Green Info Banner */}
                        <div className="bg-[#7AE7A4] rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 text-white text-xs sm:text-sm leading-relaxed">
                            <FaInfoCircle className="w-4 h-4 shrink-0 mt-0.5 text-black" />
                            <p className='text-black'>{kanhaSafari.infoBanner}</p>
                        </div>

                        {/* 2x2 Zone Pricing Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {kanhaSafari.pricingCards.map((card) => {
                                const isCore = card.type === 'core';
                                return (
                                    <div
                                        key={card.id}
                                        className={`bg-white rounded-xl border p-4 sm:p-5 ${isCore ? 'border-[#1b4332]' : 'border-[#eed28f]'
                                            }`}
                                    >
                                        {/* Top Badge & Day Type */}
                                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                                            <span
                                                className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded ${isCore
                                                    ? 'bg-[#e6f0ec] text-[#FF5722]'
                                                    : 'bg-[#fcf1cf] text-[#5c3d00]'
                                                    }`}
                                            >
                                                {card.badge}
                                            </span>
                                            <span className="text-xs font-medium text-slate-600">
                                                {card.dayType}
                                            </span>
                                        </div>

                                        {/* Indian / Foreigner Rates */}
                                        <div className="grid grid-cols-2 gap-3 mt-4">
                                            <div>
                                                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                                    Indian
                                                </div>
                                                <div className="font-serif text-[15px] xl:text-[18px] font-bold text-slate-900 mt-0.5">
                                                    {card.indianPrice}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                                    Foreigner
                                                </div>
                                                <div className="font-serif text-[15px] xl:text-[18px] font-bold text-slate-900 mt-0.5">
                                                    {card.foreignerPrice}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Zone Pills */}
                                        <div className="flex flex-wrap gap-1.5 mt-4">
                                            {card.zones.map((zone) => (
                                                <span
                                                    key={zone}
                                                    className="bg-[#f1f3f1] text-slate-700 text-[11px] font-medium px-2.5 py-1 rounded-md"
                                                >
                                                    {zone}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Safari Timings Bar */}
                        <div className="bg-[#f5f6f3] border border-slate-200/80 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-7 h-7 rounded-full bg-[#fdf0d5] text-[#9a6200] flex items-center justify-center shrink-0">
                                        <FaSun className="w-3.5 h-3.5" />
                                    </span>
                                    <span className="text-xs sm:text-sm text-slate-800">
                                        <strong className="font-semibold">Morning Safari :</strong>{' '}
                                        {kanhaSafari.timings.morning}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <span className="w-7 h-7 rounded-full bg-[#e6eeea] text-[#18442f] flex items-center justify-center shrink-0">
                                        <FaMoon className="w-3.5 h-3.5" />
                                    </span>
                                    <span className="text-xs sm:text-sm text-slate-800">
                                        <strong className="font-semibold">Evening Safari :</strong>{' '}
                                        {kanhaSafari.timings.evening}
                                    </span>
                                </div>
                            </div>
                            <p className="mt-2 text-right text-xs italic text-slate-500">
                                {kanhaSafari.timings.note}
                            </p>
                        </div>

                        {/* Guidelines List */}
                        <div className="space-y-3">
                            {kanhaSafari.guidelines.map((rule) => (
                                <div
                                    key={rule}
                                    className="flex items-start gap-3 bg-[#fdf5f3] border border-[#f2e2de] rounded-xl px-4 py-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed"
                                >
                                    <FaCalendarCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#c86b52]" />
                                    <p>{rule}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Calendar & Booking Form */}
                    <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6 space-y-5">
                        <div className="bg-[#14201A] rounded-xl px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-sm sm:text-base font-bold text-white">
                                {safariData.bookingCardTitle}
                            </h2>
                            <a
                                href={safariData.contactPhoneHref}
                                className="inline-flex items-center rounded-full bg-white/10 hover:bg-white/15 px-3 py-1 text-xs font-semibold text-[#facc15] transition"
                            >
                                Call {safariData.contactPhone}
                            </a>
                        </div>

                        <div className="bg-[#f8f8f0] border border-slate-200/80 rounded-xl p-4 sm:p-5">
                            <div className="flex items-center justify-between mb-4">
                                <button
                                    type="button"
                                    onClick={() => shiftMonth(-1)}
                                    disabled={isPrevDisabled}
                                    aria-label="Previous month"
                                    className={`w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center transition ${isPrevDisabled
                                        ? 'text-green-400 cursor-not-allowed'
                                        : 'text-slate-700 hover:bg-slate-50 cursor-pointer'
                                        }`}
                                >
                                    <FaChevronLeft className="w-4 h-4" />
                                </button>

                                <div className="text-center">
                                    <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                                        Choose Your Date
                                    </div>
                                    <div className="text-sm sm:text-base mt-0.5">
                                        <span className="font-bold text-slate-900">{MONTHS[viewMonth]}</span>{' '}
                                        <span className="text-slate-500">{viewYear}</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => shiftMonth(1)}
                                    aria-label="Next month"
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center transition cursor-pointer"
                                >
                                    <FaChevronRight className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="grid grid-cols-7 text-center text-[10px] sm:text-[11px] font-bold text-slate-500 mb-2">
                                {WEEKDAYS.map((d) => (
                                    <div key={d} className="py-1">{d}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-y-1.5 text-center">
                                {cells.map((day, idx) => {
                                    if (day === null) return <div key={`empty-${idx}`} className="h-9" />;
                                    const cellDate = new Date(viewYear, viewMonth, day);
                                    const isPast = cellDate < today;
                                    const isSelected = formatISO(cellDate) === selectedISO;

                                    return (
                                        <div key={day} className="flex items-center justify-center">
                                            <button
                                                type="button"
                                                disabled={isPast}
                                                onClick={() => setSelectedDate(cellDate)}
                                                className={`w-9 h-9 rounded-lg text-xs sm:text-sm font-semibold transition ${isSelected
                                                    ? 'bg-[#7AE7A4] text-black border-2 border-[#eab308] shadow-sm cursor-pointer'
                                                    : isPast
                                                        ? 'text-slate-400 cursor-not-allowed'
                                                        : 'text-slate-800 hover:bg-[#18442f]/10 cursor-pointer'
                                                    }`}
                                            >
                                                {day}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-t border-slate-200/80 mt-4 pt-3 flex items-center justify-between text-xs">
                                <span className="text-slate-500">Selected Date</span>
                                <span className="font-bold text-slate-900">{selectedISO}</span>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                                        Safari Vehicle *
                                    </label>
                                    <select
                                        name="vehicle"
                                        value={formData.vehicle}
                                        onChange={handleVehicleChange}
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                    >
                                        {(Object.keys(safariData.zonesByVehicle) as VehicleType[]).map((v) => (
                                            <option key={v} value={v}>{v}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                                        Safari Zone *
                                    </label>
                                    <select
                                        name="zone"
                                        value={formData.zone}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                    >
                                        {safariData.zonesByVehicle[formData.vehicle].map((zone) => (
                                            <option key={zone} value={zone}>{zone}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                                        Timing Slot *
                                    </label>
                                    <select
                                        name="timingSlot"
                                        value={formData.timingSlot}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                    >
                                        {safariData.slotsByVehicle[formData.vehicle].map((slot) => (
                                            <option key={slot} value={slot}>{slot}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                                        Persons (Above 5 Yrs) *
                                    </label>
                                    <select
                                        name="persons"
                                        value={formData.persons}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                    >
                                        {safariData.personOptions.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Lead Traveler Name *"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Mobile / WhatsApp Number *"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email ID for Permit *"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-[#14201A] text-white hover:bg-[#7AE7A4] hover:text-black font-bold text-xs sm:text-sm uppercase tracking-wide py-2.5 px-4 rounded-lg transition cursor-pointer"
                                >
                                    Book Safari Now
                                </button>
                            </div>
                        </form>

                        <p className="text-center text-[11px] font-medium text-red-600 pt-1">
                            {safariData.notes.idProofDisclaimer}
                        </p>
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