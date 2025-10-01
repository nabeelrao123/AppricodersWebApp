"use client";
import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const CaseStudy = () => {
    const images = [
        "/assets/case1.png",
        "/assets/case2.png",
        "/assets/case3.png",
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <section
            className="relative w-full bg-cover bg-center py-20"
            style={{ backgroundImage: "url('/assets/banner-bg.png')" }}
        >
            <div className="relative container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">
                {/* Left content */}
                <div className="lg:w-1/2 text-white text-center lg:text-left">
                    {/* Tags */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6 text-sm">
                        <button className="mt-2 px-6 py-2 bg-white text-red-600 font-semibold rounded-md hover:bg-red-700 hover:text-white transition">
                            iOS Development
                        </button>
                        <button className="mt-2 px-6 py-2 bg-white text-red-600 font-semibold rounded-md hover:bg-red-700 hover:text-white transition">
                            Android Development
                        </button>
                        <button className="mt-2 px-6 py-2 bg-white text-red-600 font-semibold rounded-md hover:bg-red-700 hover:text-white transition">
                            UI/UX Design
                        </button>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Caviar - Order Food Delivery
                    </h2>

                    {/* Description */}
                    <p className="text-gray-200 mb-6 leading-relaxed max-w-md mx-auto lg:mx-0">
                        Get Food delivered from curated lists of local restaurants right at
                        your fingertips with Caviar. Enjoy quality dining at home and make
                        any night a special occasion.
                    </p>

                    {/* Download buttons */}
                    <div className="flex justify-center lg:justify-start gap-4 mb-6">
                        <a href="#">
                            <img
                                src="/assets/appstore.png"
                                alt="Download on App Store"
                                className="h-12"
                            />
                        </a>
                        <a href="#">
                            <img
                                src="/assets/playstore.png"
                                alt="Get it on Google Play"
                                className="h-12"
                            />
                        </a>
                    </div>

                    {/* CTA */}
                    <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md font-semibold transition">
                        VIEW CASE STUDY
                    </button>
                </div>

                {/* Vertical Carousel */}
                {/* Right side - 3 vertical phone mockups */}
                <div className="lg:w-1/2 relative flex flex-col items-center h-[400px] z-10 space-y-2 ">
                    {/* First image - aligned just under overlap */}
                    <img
                        src="/assets/case1.png"
                        alt="Caviar app screen 1"
                        className="w-[300px] rounded-xl h-[200px] object-cover shadow-lg mt-[-80px]"
                    />

                    {/* Second image - centered */}
                    <img
                        src="/assets/case2.png"
                        alt="Caviar app screen 2"
                        className="w-[300px] rounded-xl h-[200px] object-cover shadow-lg mt-[-80px]"
                    />

                    {/* Third image - stick to bottom */}
                    <img
                        src="/assets/case3.png"
                        alt="Caviar app screen 3"
                        className="w-[300px] rounded-xl h-[800px] object-cover shadow-lg mt-[-80px]"
                    />
                </div>


                <div>
                    <button
                        onClick={prevSlide}
                        className="absolute top-4 bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition"
                    >
                        <ChevronUp size={20} />
                    </button>

                    {/* Down Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute bottom-4 bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition">

                    </button>
                </div>
            </div>
        </section>
    );
};

export default CaseStudy;
