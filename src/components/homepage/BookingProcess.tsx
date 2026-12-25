interface BookingArray {
    heading: string;
    para: string
}

export default function BookingProcess() {
    const BookingSteps: BookingArray[] = [
        {
            heading: "Choose Zone & Date",
            para: "Select Kisli, Mukki, Sarhi, or Kanha core zone and your preferred safari slot."
        },
        {
            heading: "Confirm & Pay",
            para: "Share traveller details, add hotel if needed, and complete secure online payment."
        },
        {
            heading: "Enjoy Your Safari",
            para: "Receive permit confirmation and meet your guide at the gate for an unforgettable ride."
        }
    ]
    return (
        <div className="w-full px-4 sm:px-10 pb-15">
            <div className="flex flex-col items-center justify-center text-center font-bold py-8 w-full h-auto ">
                <h1 className="text-2xl sm:text-[40px] leading-tight">Simple Safari Booking Process</h1>

                <p className="mt-2 text-sm sm:text-base font-normal">Book 30–45 days ahead for core zone permits. We handle permits, guides, and stay arrangements.</p>
            </div>
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5">

                {/* Connecting line */}
                <div className="hidden md:block absolute left-[16.6667%] right-[16.6667%] top-5 h-[2px] bg-black" />

                {BookingSteps.map((step, index) => (
                    <div
                        key={step.heading}
                        className="relative z-10 flex flex-col items-center"
                    >   
                        {/* Circle */}
                        <div className="w-10 h-10 shrink-0 rounded-full border-2 border-black bg-[#7ae7a4]" />

                        {/* Card */}
                        <div className="mt-10 w-full max-w-[300px] bg-white rounded-xl p-4 shadow-md">

                            <h2 className="font-semibold text-lg border-b pb-2">
                                {index + 1}. {step.heading}
                            </h2>

                            <p className="text-gray-600 mt-3 leading-relaxed">
                                {step.para}
                            </p>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}
