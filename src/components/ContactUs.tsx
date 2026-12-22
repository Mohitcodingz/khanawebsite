import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { FiMessageSquare } from "react-icons/fi";
import { IoMailSharp, IoLocationSharp, IoSend } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";

interface ContactItems {
  id: string;
  label: string;
  icon: ReactNode;
  para: string;
  href?: string;
}

interface InquiryForm {
  fullName: string;
  phone: string;
  email: string;
  requirements: string;
}

export default function ContactUs() {
  const [formData, setFormData] = useState<InquiryForm>({
    fullName: '',
    phone: '',
    email: '',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const ContactItem: ContactItems[] = [
    {
      id: 'whatsapp',
      label: 'WhatsApp & Tour Planning',
      icon: <FiMessageSquare className="w-5 h-5" />,
      para: '+91- 9286543583',
      href: 'tel:+919286543583',
    },
    {
      id: 'email',
      icon: <IoMailSharp className="w-5 h-5" />,
      label: 'Email Inquiries',
      para: 'contact@kanhanationalparkonline.in',
      href: 'mailto:contact@kanhanationalparkonline.in',
    },
    {
      id: 'location',
      icon: <IoLocationSharp className="w-5 h-5" />,
      label: 'DESTINATION TOURISM',
      para: 'HOUSE NO-C-114-C-51 GALI-B SINGH USMANPUR, USMANPUR DELHI-110053, Usmanpur, New Delhi, Shahdara, Delhi, 110053',
    },
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Kanha Inquiry:', formData);
    setSubmitted(true);
    setFormData({ fullName: '', phone: '', email: '', requirements: '' });
  };

  return (
    <div className="mt-[50px] mb-[50px] w-full px-4 sm:px-6">
      <h1 className="text-center text-2xl sm:text-4xl font-extrabold text-[#0E1612] tracking-tight mb-8 sm:mb-10">
        Contact Us
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[4.5fr_5.5fr] gap-6 lg:gap-[40px] items-start">
        {/* Left Side */}
        <div>
          <div className="border rounded-[10px] border-slate-200 bg-slate-100">
            <h2 className="px-5 pt-4 pb-3 text-[20px] font-bold text-[#0E1612]">
              Helpline &amp; Information
            </h2>
            <hr className="border-slate-200 mx-5" />

            <div className="py-2">
              {ContactItem.map((e) => (
                <div key={e.id} className="flex items-start gap-3.5 px-5 py-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-100/80 text-amber-800">
                    {e.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{e.label}</h3>
                    {e.href ? (
                      <a
                        href={e.href}
                        className="text-sm text-slate-600 hover:text-[#0E1612] hover:underline leading-relaxed mt-0.5 inline-block break-all"
                      >
                        {e.para}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        {e.para}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-[20px] border rounded-[10px] border-slate-200 bg-slate-100 p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-100/80 text-amber-800">
              <IoMdTime className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Working Hours:</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                7:00 AM to 9:00 PM (Monday to Sunday, All 7 Days Operational)
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Inquiry Form */}
        <div className="border rounded-[10px] border-slate-200 bg-slate-100 p-5 sm:p-7">
          <h2 className="text-[20px] font-bold text-[#0E1612]">
            Send Online Safari Inquiry
          </h2>
          <p className="text-sm text-slate-600 mt-1 mb-5">
            Fill in your travel preferences and our coordinator will respond with zone
            availability and price quotation.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Your Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full rounded-[8px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0E1612]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Mobile number"
                  className="w-full rounded-[8px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0E1612]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  className="w-full rounded-[8px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0E1612]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="requirements"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Travel Plan &amp; Requirements
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                value={formData.requirements}
                onChange={handleChange}
                placeholder="Preferred dates, number of travelers, preferred zone (Core / Buffer), resort preferences..."
                className="w-full rounded-[8px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0E1612]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0E1612] hover:bg-[#1f3027] text-white font-bold text-xs sm:text-sm uppercase tracking-wider py-3 px-6 rounded-[8px] flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <IoSend className="w-4 h-4" />
              <span>Send Safari Inquiry</span>
            </button>

            {submitted && (
              <p className="text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-[8px] px-3.5 py-2.5 text-center">
                Enquiry submitted. Our coordinator will contact you shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}