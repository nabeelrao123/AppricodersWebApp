import React from "react";

const Testimonials = () => {
    return (
        <section
            className="relative bg-cover bg-center min-h-[800px] flex items-center justify-center px-6 lg:px-20"
            style={{ backgroundImage: "url('/assets/testimonial-bg.png')" }}
        >
            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 text-white text-center lg:text-left">
                {/* Left side */}
                <div className="lg:w-1/2">
                    <p className="text-sm uppercase tracking-wider mb-2">CLIENT TESTIMONIALS</p>
                    <h3 className="text-2xl lg:text-3xl font-bold">
                        What our clients are Saying.
                    </h3>
                </div>

                {/* Right side - testimonial card */}
                <div className="lg:w-1/2 bg-white text-gray-800 rounded-xl shadow-lg p-8">
                    <div className="flex items-center gap-4 mb-4">
                        <img
                            src="/assets/client.png"
                            alt="Scarlett Lawrence"
                            className="w-14 h-14 rounded-full object-cover"
                        />
                        <div>
                            <h4 className="font-bold text-gray-900">Scarlett Lawrence</h4>
                        </div>
                    </div>
                    <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                        Thank you team! Assigning you guys have a great understanding of
                        what’s required and helped me refine the product in a very short time.
                        You guys nailed it! You delivered exactly what I wanted and much more.
                        From consultation, design to development, everything was top-notch.
                    </p>

                    {/* Slider dots */}
                    <div className="flex gap-2 justify-center lg:justify-start">
                        <span className="w-3 h-3 bg-red-600 rounded-full"></span>
                        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
                        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
