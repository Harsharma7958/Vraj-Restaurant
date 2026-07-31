import { motion } from 'framer-motion'
import { Wind, Users, Cake, PartyPopper, Briefcase, Car, ShoppingBag, Sparkles } from 'lucide-react'
import Divider from './Divider'

const items = [
  { icon: Sparkles, label: 'Luxury Ambience' },
  { icon: Wind, label: 'Air Conditioned' },
  { icon: Users, label: 'Family Seating' },
  { icon: Cake, label: 'Birthday Celebration' },
  { icon: PartyPopper, label: 'Kitty Party' },
  { icon: Briefcase, label: 'Corporate Dinner' },
  { icon: Car, label: 'Parking Available' },
  { icon: ShoppingBag, label: 'Takeaway' },
]

export default function Experience() {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-10 bg-ink-secondary/40">
      <div className="max-w-7xl mx-auto text-center mb-14">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">What Awaits You</p>
        <h2 className="font-display text-3xl md:text-5xl">
          The <span className="text-gradient-gold">Experience</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="flex flex-col items-center text-center gap-3 bg-ink-card rounded-luxe p-6 border border-white/5 hover:border-gold/25 transition-colors"
          >
            <it.icon size={24} className="text-gold-light" strokeWidth={1.6} />
            <span className="text-xs md:text-sm text-white/70 font-light">{it.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
