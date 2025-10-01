// import logo from './logo.png'

export default function Footer() {
  return (
    <footer className="bg-[linear-gradient(41.37deg,#20222D_34.36%,#262835_65.95%)] text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Contact Section */}
        <div>
          {/* <img src={logo} alt="Appricoders Logo" className="w-24 h-auto mb-4" /> */}
          <h4 className="text-white font-semibold text-[22px] leading-[28px] font-['Segoe_UI']">
            Contact Us
          </h4>
          <div className="mt-5 space-y-2 text-[14px]">
            <p className="hover:text-white transition-colors">📞 Tel: +1 (800) 826-8018</p>
            <p className="hover:text-white transition-colors">✉️ Email: info@appicoders.com</p>
          </div>
        </div>

        {/* About Section */}
        <div>
          <h4 className="text-white font-semibold text-[22px] leading-[28px] font-['Segoe_UI']">
            About
          </h4>
          <ul className="space-y-3 mt-5 text-[14px]">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Services Section */}
        <div>
          <h4 className="text-white font-semibold text-[22px] leading-[28px] font-['Segoe_UI']">
            Appricoders Services
          </h4>
          <ul className="space-y-3 mt-5 text-[14px]">
            <li><a href="#" className="hover:text-white transition-colors">iPhone Application Development</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Android Application Development</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Enterprise App Development</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-[13px] text-gray-400">
        © 2025 Appricoders. All rights reserved.
      </div>
    </footer>
  )
}
