export default function TechnologiesSection() {
    return (
        <section className="relative bg-gray-900 py-10 px-6 lg:px-20 text-white overflow-hidden">
            {/* Foggy Overlay */}
            <div
                className="absolute inset-0 bg-[url('/assets/fog-texture.png')] bg-cover bg-center opacity-20 mix-blend-lighten"
            ></div>

            {/* Optional: white blurred mist layer */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

            {/* Heading */}
            <div className="relative text-center mb-14 z-10">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
                    Technologies
                </h2>
            </div>

            {/* Content Grid */}
            <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10">

                {/* Text Card */}
                <div className="text-gray-900 bg-white/95 px-10 py-12 rounded-xl shadow-lg relative h-[380px] flex flex-col justify-center">
                    <div>
                        <h3 className="text-3xl font-bold mb-4">Cloud Solutions</h3>
                        <p className="text-gray-700 text-base leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Vivamus nisi libero, bibendum vel tempor sed, ullamcorper
                            quis diam. Et leo eu, bibendum ac purus. Sed felis sapien,
                            rutrum ut tempus quis, elementum eu dui.
                        </p>
                    </div>

                    {/* Decorative Bars */}
                    <div className="absolute bottom-6 left-6 flex space-x-2">
                        <span className="w-8 h-1 bg-red-600 rounded-full"></span>
                        <span className="w-4 h-1 bg-red-300 rounded-full"></span>
                    </div>
                </div>

                {/* Image Side */}
                <div className="relative h-[380px] flex items-center justify-center">
                    <img
                        src="/assets/tech-img.png"
                        alt="Cloud"
                        className="rounded-xl shadow-2xl object-cover max-h-full w-full md:w-[120%] -ml-14"
                    />
                </div>
            </div>
        </section>
    );
}
