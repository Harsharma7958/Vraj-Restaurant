import { Instagram, Facebook, Phone, Mail, Clock } from 'lucide-react'

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Location', href: '#location' },
]

export default function Footer() {
  return (
    <footer className="bg-ink-secondary border-t border-white/5 pt-16 pb-8 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo.png" alt="VRAJ Restaurant" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl text-white">VRAJ</span>
          </div>
          <p className="text-white/50 text-sm font-light leading-relaxed">
            A premium pure vegetarian family restaurant in Barnagar, Ujjain — purity defined by tradition.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-light mb-4">Navigation</h4>
          <ul className="space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-white/55 text-sm hover:text-gold-light transition-colors font-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-light mb-4">Working Hours</h4>
          <div className="flex items-start gap-2 text-white/55 text-sm font-light">
            <Clock size={16} className="mt-0.5 shrink-0" />
            <div>
              <p>Mon &ndash; Sun</p>
              <p>11:00 AM &ndash; 11:00 PM</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold-light mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 text-white/55 font-light">
              <Phone size={15} className="shrink-0" /> +91 09201 101574
            </li>
            <li className="flex items-center gap-2 text-white/55 font-light">
              <Mail size={15} className="shrink-0" /> hello@vrajrestaurant.com
            </li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a
              href="https://www.instagram.com/vrajrestro/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="VRAJ Restaurant on Instagram"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-gold hover:text-gold-light text-white/60 transition-colors"
            >
              <Instagram size={17} />
            </a>
            <a
              href="#"
              aria-label="VRAJ Restaurant on Facebook"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-gold hover:text-gold-light text-white/60 transition-colors"
            >
              <Facebook size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="divider-line max-w-7xl mx-auto mb-6" />

      <p className="text-center text-white/35 text-xs font-light">
        &copy; {new Date().getFullYear()} VRAJ Restaurant, Barnagar, Ujjain. All rights reserved.
      </p>
    </footer>
  )
}
