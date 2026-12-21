import { useState } from "react";
interface FaqItem {
    question: string;
    answer: string;
}

const FAQS: FaqItem[] = [
    {
        question: 'What are the striking features of Kanha National Park?',
        answer:
            'Kanha is known for its sal and bamboo forests, open grasslands (maidans), and wildlife including Bengal tigers, hard-ground barasingha (swamp deer), leopards, wild dogs, and diverse forest birds.',
    },
    {
        question: 'Is it safe to visit Kanha National Park?',
        answer:
            'Visiting is generally safe when you follow Forest Department rules. Safaris run in registered vehicles with authorized drivers and guides, and visitors must stay inside the vehicle inside safari zones.',
    },
    {
        question: 'How can I book a safari at Kanha National Park?',
        answer:
            'Permits are booked online through the official Madhya Pradesh Forest Department portal or with help from a travel coordinator, subject to zone and slot availability. A valid government-issued photo ID is typically required for each traveler.',
    },
    {
        question: 'What should I bring to a Kanha National Park trip?',
        answer:
            'Bring earth-toned clothing, a warm layer for early morning drives, comfortable closed shoes, sun protection, binoculars, a camera, water, and the original photo ID used for booking.',
    },
    {
        question: 'What are the safari timings at Kanha National Park?',
        answer:
            'Morning jeep safaris usually run around 6:00 am to 11:30 am, and evening drives typically last about 3 hours from roughly 3:00 pm to 6:00 pm. Exact timings vary by season and Forest Department regulations.',
    },
    {
        question: 'Can I visit Kanha National Park during the monsoon season?',
        answer:
            'Core safari zones typically close during the monsoon (usually July to September). Select buffer zones may remain open depending on weather and Forest Department notices, so check current status before planning.',
    },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="max-w-6xl mx-auto px-4 py-10">
            <div className="flex flex-col items-center justify-center font-bold py-8 w-full h-auto ">
                <h1 className="text-[40px] text-center">What You Should Know <br /> About Kanha National Park?</h1>

                {/* <p>Discover wildlife safaris, nature experiences and local culture around Kanha.</p> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {FAQS.map((item, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div
                            key={item.question}
                            className="bg-white border border-[#D1D5DC] rounded-md overflow-hidden"
                        >
                            <button
                                type="button"
                                onClick={() => handleToggle(index)}
                                aria-expanded={isOpen}
                                className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left cursor-pointer"
                            >
                                <span className="text-[15px] sm:text-base font-semibold text-black leading-snug">
                                    {item.question}
                                </span>

                                <span
                                    className="w-10 h-10 rounded-[4px] bg-black text-white flex items-center justify-center shrink-0"
                                    aria-hidden="true"
                                >
                                    <svg
                                        className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''
                                            }`}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    >
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                </span>
                            </button>

                            {isOpen && (
                                <div className="px-5 pb-4 pt-2 text-sm text-neutral-700 leading-relaxed border-t border-neutral-100">
                                    {item.answer}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>  
    );
}