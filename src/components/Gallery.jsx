import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Divider from './Divider'
import { gallery } from '../data/menu'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 lg:px-10 bg-ink">
      <div className="max-w-7xl mx-auto text-center mb-14">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">A Glimpse Inside</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Restaurant <span className="text-gradient-gold">Gallery</span>
        </h2>
        <Divider />
      </div>

      <div className="max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {gallery.map((g, i) => (
          <motion.button
            key={g.id}
            onClick={() => setSelected(g)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            className={`img-zoom block w-full rounded-luxe-lg overflow-hidden break-inside-avoid cursor-zoom-in ${
              g.tall ? 'h-[420px]' : 'h-[280px]'
            }`}
          >
            <img src={g.src} alt="VRAJ Restaurant gallery" className="w-full h-full object-cover" loading="lazy" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[150] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected.src}
              alt="Enlarged gallery view"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="max-h-[85vh] max-w-full rounded-luxe-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-gold-light"
              aria-label="Close lightbox"
            >
              <X size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
