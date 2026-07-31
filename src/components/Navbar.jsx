import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Signature', href: '#signature' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-ink/90 backdrop-blur-md shadow-[0_2px_20px_-4px_rgba(0,0,0,0.6)] py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <img src="/logo.png" alt="VRAJ Restaurant logo" className="h-11 w-11 object-contain" />
            <span className="font-display text-xl tracking-wide text-white group-hover:text-gold-light transition-colors">
              VRAJ
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] tracking-wide uppercase text-white/75 hover:text-gold-light transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a href="#reserve" className="btn-gold px-6 py-2.5 rounded-luxe text-sm">
              Reserve Table
            </a>
          </div>

          <button
            className="lg:hidden text-gold-light"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <img src="/logo.png" alt="VRAJ" className="h-10 w-10 object-contain" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-gold-light">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-6 py-10">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-display text-2xl py-3 border-b border-white/5 text-white/85 hover:text-gold-light transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <a href="#reserve" onClick={() => setOpen(false)} className="btn-gold mt-6 text-center py-3 rounded-luxe">
                Reserve Table
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
