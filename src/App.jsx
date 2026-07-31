import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyUs from './components/WhyUs'
import SignatureDishes from './components/SignatureDishes'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'
import Experience from './components/Experience'
import Reviews from './components/Reviews'
import Reserve from './components/Reserve'
import Location from './components/Location'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import CursorGlow from './components/CursorGlow'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Loader show={loading} />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <WhyUs />
        <SignatureDishes />
        <MenuSection />
        <Gallery />
        <Experience />
        <Reviews />
        <Reserve />
        <Location />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
