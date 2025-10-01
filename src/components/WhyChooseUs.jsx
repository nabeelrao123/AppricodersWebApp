import React from "react";

const WhyChooseUs = () => {
    return (
        <section className="w-full bg-gray-50 py-16 px-6 lg:px-20 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Us?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
                With our unique approach and cost-effective solutions, your business will
                prosper because quality is the top priority for us.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Card 1 */}
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mx-auto mb-6">
                        <img src="/assets/icon1.png" alt="Business Approach" className="w-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Focused Business Approach</h3>
                    <p className="text-gray-500 text-sm">
                        We research, plan, and execute to provide business solutions that work
                        for you. We make ideas of our clients stand out in the crowd.
                    </p>
                </div>

                {/* Card 2 - Active */}
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-600 mx-auto mb-6">
                        <img src="/assets/icon2.png" alt="Professional Team" className="w-8 invert" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Professional Team</h3>
                    <p className="text-gray-500 text-sm">
                        Our mobile development company has experienced and talented developers
                        who specialize in Android, iOS, and website platforms.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mx-auto mb-6">
                        <img src="/assets/icon1.png" alt="Payment Terms" className="w-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Flexible Payment Terms</h3>
                    <p className="text-gray-500 text-sm">
                        Our prices are designed with most competitive market rates to fit your
                        project requirements, no matter what your project progress is.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
