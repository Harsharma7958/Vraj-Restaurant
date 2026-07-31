import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import Divider from './Divider'

export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32 px-6 lg:px-10 bg-ink">
      <div className="max-w-7xl mx-auto text-center mb-14">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">Find Us</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Our <span className="text-gradient-gold">Location</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="bg-ink-card rounded-luxe-lg p-8 border border-white/5 flex flex-col justify-between"
        >
          <div>
            <MapPin className="text-gold-light mb-4" size={28} />
            <h3 className="font-display text-xl text-white mb-3">VRAJ Restaurant</h3>
            <p className="text-white/60 font-light leading-relaxed mb-6">
              Barnagar,<br />
              District Ujjain,<br />
              Madhya Pradesh, India
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=VRAJ+Restaurant+Barnagar+Ujjain+Madhya+Pradesh"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center justify-center gap-2 py-3 rounded-luxe text-sm"
          >
            <Navigation size={16} /> Get Directions
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-2 rounded-luxe-lg overflow-hidden border border-white/5 min-h-[320px]"
        >
          <iframe
            title="VRAJ Restaurant location map"
            src="https://www.google.com/maps?q=Barnagar,+Ujjain,+Madhya+Pradesh&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 320 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  )
}
