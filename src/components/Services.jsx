const services = [
    {
        title: "Custom Mobile Applications",
        desc: "iOS, Android and Wearable Apps",
        icon: "/assets/icons/mobile.png",
    },
    {
        title: "Custom Web Development",
        desc: "Robust Webs, Progressive Web Apps",
        icon: "/assets/icons/web.png",
    },
    {
        title: "Augmented Reality",
        desc: "Futuristic AR Apps",
        icon: "/assets/icons/ar.png",
    },
    {
        title: "Artificial Intelligence",
        desc: "Innovative AI & ML Solutions",
        icon: "/assets/icons/ai.png",
    },
    {
        title: "Blockchain Development",
        desc: "Custom Blockchain Solutions",
        icon: "/assets/icons/blockchain.png",
    },
    {
        title: "MVP Development",
        desc: "For Startups & Entrepreneurs",
        icon: "/assets/icons/mvp.png",
    },
];

const Services = () => {
    return (
        <section className="relative bg-white overflow-hidden pb-0 pt-0">
            <div
                className="absolute inset-0 bg-red-600"
                style={{
                    clipPath: "polygon(0 60px, 100% 0, 100% calc(100% - 60px), 0% 100%)",
                }}
            ></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 lg:px-12 py-20">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Left side - text */}
                    <div className="lg:w-1/2 text-white">
                        <h2
                            className="text-4xl lg:text-5xl font-bold mb-4"
                            style={{ fontFamily: "Segoe UI" }}
                        >
                            Our <span className="text-black">Services</span>
                        </h2>
                        <p className="text-lg text-gray-100 mb-10">
                            Get to know about what we’re good at.
                        </p>

                        {/* Services Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {services.map((service, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <img
                                        src={service.icon}
                                        alt={service.title}
                                        className="w-10 h-10"
                                    />
                                    <div>
                                        <h3 className="font-semibold">{service.title}</h3>
                                        <p className="text-sm text-gray-200">{service.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right side - illustration */}
                    <div className="lg:w-1/2 flex justify-center relative">
                        <img
                            src="/assets/service-img.png"
                            alt="services illustration"
                            className="relative z-20 max-w-md lg:max-w-lg drop-shadow-2xl -mb-20"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
