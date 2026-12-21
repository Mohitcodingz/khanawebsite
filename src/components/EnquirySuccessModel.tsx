import { FaCheck } from "react-icons/fa";

interface EnquirySuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function EnquirySuccessModal({
    isOpen,
    onClose,
}: EnquirySuccessModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-success-title"
        >
            <div
                className="w-full max-w-md rounded-2xl bg-white px-6 py-10 text-center shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#ebf7ed]">
                    <FaCheck className="h-7 w-7 text-[#1f6b36]" strokeWidth={2.75} />
                </div>

                <h3
                    id="enquiry-success-title"
                    className="text-2xl font-extrabold leading-tight text-[#123c29]"
                >
                    Enquiry Submitted
                    <br />
                    Successfully!
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Thank you for your enquiry. Our representative will contact you shortly.
                </p>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 min-w-[112px] rounded-lg bg-[#1d6e34] px-8 py-2.5 text-sm font-bold text-white transition hover:bg-[#165528] cursor-pointer"
                >
                    OK
                </button>
            </div>
        </div>
    );
}