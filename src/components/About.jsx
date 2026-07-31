import { motion } from 'framer-motion'
import Divider from './Divider'

const points = [
  'Premium ambience crafted for family celebrations',
  'Authentic Indian flavours rooted in tradition',
  'Spacious, elegant family dining halls',
  'Fresh ingredients sourced with care, every day',
  'Traditional recipes, modern presentation',
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 lg:px-10 bg-ink relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          className="img-zoom rounded-luxe-lg overflow-hidden relative"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img
            src="/interior.jpg"
            alt="VRAJ Restaurant elegant interior seating"
            className="w-full h-[420px] md:h-[520px] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 ring-1 ring-gold/20 rounded-luxe-lg pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">About Restaurant</p>
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6">
            About <span className="text-gradient-gold">VRAJ</span>
          </h2>
          <p className="text-white/65 leading-relaxed mb-8 font-light">
            VRAJ Restaurant brings a premium dining experience to Barnagar, Ujjain — where
            luxurious interiors meet the comforting authenticity of home-style Indian cooking.
            Every dish is prepared purely vegetarian, every table set for family, and every
            evening designed to feel like a celebration.
          </p>

          <ul className="space-y-3 mb-10">
            {points.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex items-start gap-3 text-white/75 font-light"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                {p}
              </motion.li>
            ))}
          </ul>

          <Divider />
          <p className="font-display italic text-xl md:text-2xl text-center text-gold-light mt-4">
            &ldquo;Purity Defined by Tradition&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  )
}
