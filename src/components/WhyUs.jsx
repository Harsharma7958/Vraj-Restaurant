import { motion } from 'framer-motion'
import { Gem, Leaf, ChefHat, Users } from 'lucide-react'
import Divider from './Divider'

const cards = [
  { icon: Gem, title: 'Luxury Ambience', desc: 'Curated interiors, warm lighting, and refined decor for every occasion.' },
  { icon: Leaf, title: 'Fresh Ingredients', desc: 'Sourced daily to ensure purity, taste, and quality in every dish.' },
  { icon: ChefHat, title: 'Authentic Taste', desc: 'Traditional recipes crafted with modern culinary finesse.' },
  { icon: Users, title: 'Family Friendly', desc: 'Spacious seating designed for celebrations, big and small.' },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 px-6 lg:px-10 bg-ink-secondary/40">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">The VRAJ Difference</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Why Choose <span className="text-gradient-gold">VRAJ</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.12, duration: 0.7, ease: 'easeOut' }}
            whileHover={{ y: -8 }}
            className="bg-ink-card rounded-luxe-lg p-8 border border-white/5 hover:border-gold/30 transition-colors duration-500 group"
          >
            <div className="w-14 h-14 rounded-luxe bg-gold-gradient flex items-center justify-center mb-6 group-hover:shadow-gold transition-shadow duration-500">
              <c.icon size={26} className="text-ink" strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-xl mb-2 text-white">{c.title}</h3>
            <p className="text-white/55 text-sm font-light leading-relaxed">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
