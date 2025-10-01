
const Intro = () => {
    return (
        <section className="relative bg-[#fff] text-white">
            {/* Curved bottom */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg
                    className="relative block w-full h-[100px]"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    viewBox="0 0 1200 120"
                >
                    <path
                        d="M321.39,56.44C190.5,82.19,95.2,114.36,0,120V0H1200V27.35c-104.47,37.65-209.39,63.95-321.39,29.09C748.16,24.16,634.7-7.82,504.08,6.39,436.09,14,377.31,42.3,321.39,56.44Z"
                        className="fill-white"
                    ></path>
                </svg>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
                    {/* Left - Heading */}
                    <h2
                        className="text-[28px] md:text-[36px] lg:text-[44px] font-bold leading-tight lg:w-1/2"
                        style={{ fontFamily: 'Segoe UI' }}
                    >
                        <span className="text-red-500">Appicoders –</span>{" "}
                        <span className="text-black">
                            #<span className="text-red-500">1</span> Mobile App & Web Development Company in USA
                        </span>
                    </h2>

                    {/* Right - Paragraph */}
                    <p
                        className="text-[16px] md:text-[18px] lg:text-[20px] font-medium leading-relaxed lg:w-1/2"
                        style={{ fontFamily: "Segoe UI", color: "#20222D" }}
                    >
                        Welcome to Appicoders, your trusted partner for expert mobile app
                        and web development. With over 10+ years of experience, we
                        specialize in designing, developing, and marketing cutting-edge
                        solutions for all major mobile platforms, including Android, iOS,
                        and Windows.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Intro;
