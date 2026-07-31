import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const stats = [
  { value: '1000+', label: 'Happy Customers' },
  { value: '100%', label: 'Pure Vegetarian' },
  { value: 'Est.', label: 'Premium Family Dining' },
]

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: "url('/exterior-night.jpg')",
          animation: 'heroZoom 22s ease-in-out infinite alternate',
        }}
      />
      <style>{`
        @keyframes heroZoom {
          0% { transform: scale(1.08); }
          100% { transform: scale(1.18); }
        }
      `}</style>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24">
        <motion.img
          src="/logo.png"
          alt="VRAJ Restaurant"
          className="h-28 md:h-36 object-contain mb-6 drop-shadow-[0_0_30px_rgba(212,175,55,0.35)]"
          initial={{ opacity: 0, y: -30, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.35em' }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="text-gold-light text-xs md:text-sm uppercase mb-5"
        >
          Barnagar &middot; Ujjain &middot; Madhya Pradesh
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: 'easeOut' }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] max-w-4xl text-white"
        >
          Experience the <span className="text-gradient-gold italic">Taste</span> of Tradition
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="mt-6 text-white/70 text-base md:text-lg max-w-xl font-light"
        >
          Where Purity Meets Premium Dining
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a href="#reserve" className="btn-gold px-9 py-3.5 rounded-luxe text-sm tracking-wide">
            Reserve Table
          </a>
          <a href="#menu" className="btn-outline-gold px-9 py-3.5 rounded-luxe text-sm tracking-wide">
            View Menu
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9 }}
          className="mt-16 grid grid-cols-3 gap-6 md:gap-14 glass rounded-luxe-lg px-6 md:px-12 py-6"
        >
          <div className="flex flex-col items-center">
            <div className="flex gap-0.5 text-gold mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#D4AF37" strokeWidth={0} />
              ))}
            </div>
            <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-wider">Rated</span>
          </div>
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="font-display text-lg md:text-2xl text-gold-light">{s.value}</span>
              <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-wider text-center">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[1px] h-14 bg-gradient-to-b from-gold to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </section>
  )
}
