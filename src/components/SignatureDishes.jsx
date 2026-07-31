import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'
import Divider from './Divider'
import { dishes } from '../data/menu'

const featured = [dishes[0], dishes[3], dishes[8], dishes[13], dishes[15], dishes[6]]

export default function SignatureDishes() {
  return (
    <section id="signature" className="py-24 md:py-32 px-6 lg:px-10 bg-ink">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">Chef's Selection</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Signature <span className="text-gradient-gold">Dishes</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: 'easeOut' }}
            whileHover={{ y: -10 }}
            className="group rounded-luxe-lg overflow-hidden bg-ink-card border border-white/5 hover:border-gold/25 transition-colors duration-500"
          >
            <div className="img-zoom relative h-56 overflow-hidden">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-leaf/90 px-2.5 py-1 rounded-full text-[10px] font-medium text-white uppercase tracking-wide">
                <Leaf size={11} /> Veg
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-card/90 via-transparent to-transparent" />
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gold-light/70 mb-1">{d.category}</p>
                <h3 className="font-display text-lg text-white">{d.name}</h3>
              </div>
              <span className="text-gold-light font-medium">₹{d.price}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
