import Navbar from '../sections/Navbar'
import Hero from '../sections/Hero'
import StatsBar from '../sections/StatsBar'
import About from '../sections/About'
import Features from '../sections/Features'
import Testimonials from '../sections/Testimonials'
import CTA from '../sections/CTA'
import Footer from '../sections/Footer'


export default function Home() {
  return (
    <main className="bg-dark text-white">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
