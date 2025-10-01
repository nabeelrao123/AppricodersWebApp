
export default function Hero() {
    return (
        <section className="relative">
            {/* Hero wrapper with background image */}
            <div
                className="relative z-10 bg-gradient-to-r from-[var(--app-red)] to-[var(--app-red-dark)] pt-28 pb-24 overflow-hidden bg-cover bg-center"
                style={{
                    backgroundImage: "url('/assets/hero-bg.png')", // replace with your image path
                }}
            >
                <div className="max-w-[1200px] mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-8">

                    {/* left: images (phone mockups) - 30% */}
                    <div className="w-full lg:w-[30%] flex justify-center lg:justify-start">
                        <div className="relative w-[280px] sm:w-[340px] lg:w-[380px]">
                            <img
                                src="/assets/mobile-mockup.png"
                                alt="phone-mock"
                                className="w-full mx-auto block drop-shadow-2xl"
                            />
                        </div>
                    </div>

                    {/* right: heading & CTA - 70% */}
                    <div className="w-full lg:w-[70%] text-white">
                        {/* Heading */}
                        <h1
                            className="font-bold text-[42px] sm:text-[58px] md:text-[70px] lg:text-[85px] leading-[82px] max-w-[900px]"
                            style={{ fontFamily: "Segoe UI" }}
                        >
                            Leading the Way in App Development Innovation
                        </h1>

                        {/* Paragraph */}
                        <p
                            className="mt-6 text-[20px] sm:text-[26px] md:text-[30px] lg:text-[34px] leading-[100%] font-semibold max-w-[881px] text-gray-100"
                            style={{ fontFamily: "Segoe UI" }}
                        >
                            We build Android & iOS Mobile Apps that cater all your business needs and take it on the next level.
                        </p>

                        {/* CTA + Arrows */}
                        <div className="mt-8 flex items-center gap-4">
                            <a
                                href="#"
                                className="inline-block rounded-md px-6 py-3 text-white font-semibold shadow-lg bg-black/25"
                            >
                                GET A FREE QUOTE
                            </a>

                            {/* carousel arrows simple */}
                            <div className="flex items-center gap-3 bg-white/20 rounded-full p-2">
                                <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center">
                                    ◀
                                </button>
                                <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center">
                                    ▶
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
