import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Intro from './components/Intro'
import CaseStudy from './components/CaseStudy'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import IndustriesSection from './components/Industries'
import TechnologiesSection from './components/Technologies'
import Footer from './components/Footer'


export default function App() {
  return (
    <div className="min-h-screen bg-[#111110]">
      <Header />
      <Hero />
      <Intro />
      <Services />
      <CaseStudy />
      <WhyChooseUs />
      <Testimonials />
      <IndustriesSection />
      <TechnologiesSection />
      <Footer/>
    </div>
  )
}