import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Divider from './Divider'
import { reviews } from '../data/menu'

export default function Reviews() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 5000)
    return () => clearInterval(t)
  }, [])

  const r = reviews[index]

  return (
    <section id="reviews" className="py-24 md:py-32 px-6 lg:px-10 bg-ink">
      <div className="max-w-7xl mx-auto text-center mb-14">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">Guest Stories</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Customer <span className="text-gradient-gold">Reviews</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-2xl mx-auto relative h-64 md:h-56">
        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="glass rounded-luxe-lg p-8 md:p-10 text-center absolute inset-0 flex flex-col items-center justify-center"
          >
            <Quote className="text-gold/40 mb-3" size={28} />
            <p className="text-white/75 font-light leading-relaxed mb-5">{r.text}</p>
            <div className="flex gap-1 mb-2">
              {[...Array(r.rating)].map((_, i) => (
                <Star key={i} size={14} fill="#D4AF37" strokeWidth={0} />
              ))}
            </div>
            <span className="font-display text-gold-light">{r.name}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show review ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? 'w-8 bg-gold' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
