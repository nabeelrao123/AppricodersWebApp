import React from 'react'
export default function Header() {
    return (
        <header className="absolute top-0 left-0 w-full z-30">
            <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between py-6">
                <div className="flex items-center gap-4">
                    <img src="/assets/logo-white.png" alt="Appicoders" className="h-8 w-auto" />
                </div>


                <nav className="hidden lg:flex items-center gap-6 text-white text-sm font-medium">
                    <a href="#" className="hover:underline">HOME</a>
                    <a href="#" className="hover:underline">About</a>
                    <a href="#" className="hover:underline">Services</a>
                    <a href="#" className="hover:underline">Why Choose Us</a>
                    <a href="#" className="hover:underline">Portfolio</a>
                    <a href="#" className="hover:underline">Products</a>
                    <a href="#" className="hover:underline">Testimonial</a>
                    <a href="#" className="hover:underline">Technologies</a>
                    <a href="#" className="hover:underline">Contact</a>
                </nav>


                <div className="hidden md:flex items-center">
                    <a href="tel:+18008268018" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 5h2l2 7-2 1v4l4-2 7 2 1-2h2" />
                        </svg>
                        +1 (800) 826-8018
                    </a>
                </div>


            </div>
        </header>
    )
}