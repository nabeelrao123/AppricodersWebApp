export default function IndustriesSection() {
    const industries = [
        { title: "Medical & Pharma Services", icon: "💊" },
        { title: "Training & Fitness", icon: "🏋️‍♂️", active: true },
        { title: "Fintech", icon: "💼" },
        { title: "Health & Fitness", icon: "🌿" },
        { title: "Business & Services", icon: "📁" },
        { title: "Cleaning Services", icon: "🧹" },
    ];

    return (
        <section className="bg-white py-10 px-6 lg:px-20">
            {/* Heading */}
            <div className="text-center mb-14">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                    Industries
                </h2>
                {/* <div className="w-20 h-1 bg-red-600 mx-auto rounded-full"></div> */}
            </div>

            {/* Industries Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {industries.map((item, idx) => (
                    <div
                        key={idx}
                        className={`bg-white rounded-xl shadow-md p-8 text-center`}
                    >
                        {/* Icon Circle */}
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-50 text-red-600 text-3xl mx-auto mb-6">
                            {item.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold mb-3 text-gray-900">
                            {item.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 text-sm leading-relaxed">
                            We research, plan, and execute – and the results make AppKodders
                            stand out from the crowd. We put the needs of our clients ahead of us.
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
