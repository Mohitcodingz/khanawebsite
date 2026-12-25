
import type { IconType } from 'react-icons';
import { FaBinoculars, FaTree, FaLandmark } from 'react-icons/fa';

interface ActivityItem {
    title: string;
    description: string;
    link?: {
        label: string;
        href: string;
    };
}

interface ExperienceCategory {
    category: string;
    icon: IconType;
    activities: ActivityItem[];
}

const EXPERIENCES: ExperienceCategory[] = [
    {
        category: 'Wildlife Safaris & Adventure',
        icon: FaBinoculars,
        activities: [
            {
                title: 'Morning Jeep Safari:',
                description:
                    'The early morning Kanha jeep safari offers a tranquil experience. The ride lasts for around 5 hours, usually from 6:00 am to 11:30 am. Booking for the morning slots is best during the summer season.',
            },
            {
                title: 'Evening Jeep Safari:',
                description:
                    'The jeep safari in Kanha for the evening slot provides good visibility inside the forest. During the winter season the evening slot is quite comfortable and it lasts for about 3 hours from 3:00 pm to 6:00 pm.'
            },
        ],
    },
    {
        category: 'Nature & Viewpoints',
        icon: FaTree,
        activities: [
            {
                title: 'Bamni Dadar (Sunset Point):',
                description:
                    "Known for views of Kanha's forests and grasslands; visitor access depends on current park rules and safari routes.",
            },
            {
                title: 'Guided Nature Trails & Cycling:',
                description:
                    'Explore permitted trails and village roads with local guides; walking is not allowed freely inside safari zones.',
            },
            {
                title: 'Bird Watching:',
                description:
                    'Look for Indian pittas, crested serpent eagles, parakeets and many other forest birds.',
            },
        ],
    },
    {
        category: 'Culture & Local Heritage',
        icon: FaLandmark,
        activities: [
            {
                title: 'Kanha Museum:',
                description:
                    "Learn about the reserve's wildlife, landscape and conservation history, subject to visitor access.",
            },
            {
                title: 'Tribal Village & Craft Visits:',
                description:
                    'Discover Baiga and Gond traditions and local handicrafts through respectful, community-led visits.',
            },
            {
                title: 'Tribal Bazaars & Haats:',
                description:
                    'Browse local markets and regional crafts; market days vary by village.',
            },
        ],
    },
];

export default function ThingsToDo() {
    return (
        <section className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-16 py-8">
            <div className="flex flex-col items-center justify-center text-center font-bold py-6 sm:py-8 w-full h-auto ">
                <h1 className="text-2xl sm:text-[40px] leading-tight">Things to Do in Kanha National Park</h1>

                <p className="mt-2 text-sm sm:text-base font-normal">Discover wildlife safaris, nature experiences and local culture around Kanha.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-1 md:grid-cols-[30%_70%] bg-[#EEF0CF] text-black text-sm font-semibold px-4 sm:px-6 py-4">
                    <div>Experience Category</div>
                    <div className="hidden md:block">Activities &amp; Highlights</div>
                </div>

                {/* Rows */}
                <div className="divide-y divide-slate-200">
                    {EXPERIENCES.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.category}
                                className={`grid grid-cols-1 md:grid-cols-[30%_70%] gap-4 px-4 sm:px-6 py-6 items-start ${idx % 2 === 1 ? 'bg-[#F5F7F5]' : 'bg-white'
                                    }`}
                            >
                                {/* Category Column */}
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-[#E4EFE7] text-[#134E2A] flex items-center justify-center shrink-0">
                                        <Icon className="text-base" />
                                    </div>
                                    <h3 className="font-bold text-black text-base">
                                        {item.category}
                                    </h3>
                                </div>

                                {/* Activities Column */}
                                <ul className="list-disc pl-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                                    {item.activities.map((activity) => (
                                        <li key={activity.title}>
                                            <span className="font-bold text-black">
                                                {activity.title}
                                            </span>{' '}
                                            {activity.description}
                                            {activity.link && (
                                                <a
                                                    href={activity.link.href}
                                                    className="block mt-1 w-fit text-[#9A5B13] underline underline-offset-2 hover:text-[#78440B]"
                                                >
                                                    {activity.link.label}
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Footer Note */}
            <p className="mt-3 text-xs text-slate-500">
                Note: Safari routes, museum entry and optional activities are subject to park regulations, season and local availability.
            </p>
        </section>
    );
}