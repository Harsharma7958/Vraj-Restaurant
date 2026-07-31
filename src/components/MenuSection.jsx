import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Leaf, ExternalLink } from 'lucide-react'
import Divider from './Divider'
import { categories, dishes } from '../data/menu'

export default function MenuSection() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return dishes.filter((d) => {
      const matchCat = active === 'All' || d.category === active
      const matchSearch = d.name.toLowerCase().includes(query.toLowerCase())
      return matchCat && matchSearch
    })
  }, [active, query])

  return (
    <section id="menu" className="py-24 md:py-32 px-6 lg:px-10 bg-ink-secondary/40 relative">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">Explore</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Interactive <span className="text-gradient-gold">Menu</span>
        </h2>
        <Divider />
        <p className="text-white/50 text-sm mt-2 font-light max-w-md mx-auto">
          Browse our full menu here, or order live via our official menu partner.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm uppercase tracking-wide transition-all duration-300 border ${
                  active === c
                    ? 'bg-gold-gradient text-ink border-transparent shadow-gold'
                    : 'border-white/15 text-white/60 hover:border-gold/40 hover:text-gold-light'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full bg-ink-card border border-white/10 rounded-luxe pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-gold/50 outline-none transition-colors"
            />
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((d) => (
              <motion.div
                layout
                key={d.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-4 bg-ink-card rounded-luxe p-4 border border-white/5 hover:border-gold/25 transition-colors"
              >
                <img src={d.img} alt={d.name} className="w-16 h-16 rounded-luxe object-cover shrink-0" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-sm font-medium truncate">{d.name}</h4>
                  <p className="text-[11px] text-white/40">{d.category}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-gold-light font-medium text-sm block">₹{d.price}</span>
                  <span className="inline-flex items-center gap-1 text-leaf text-[10px] mt-1">
                    <Leaf size={10} /> Veg
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-white/40 py-12">No dishes match your search.</p>
        )}
      </div>

      {/* Sticky Order Now */}
      <motion.a
        href="https://vraj.petpooja.com/orders/menu"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-6 right-6 z-40 btn-gold px-5 py-3 rounded-luxe text-sm flex items-center gap-2 shadow-gold-lg"
      >
        Order Now <ExternalLink size={15} />
      </motion.a>
    </section>
  )
}
