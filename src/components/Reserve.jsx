import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Divider from './Divider'

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', guests: '2', date: '', time: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, wire this to your booking API / email service.
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="py-24 md:py-32 px-6 lg:px-10 bg-ink-secondary/40">
      <div className="max-w-4xl mx-auto text-center mb-14">
        <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-3">Book Your Table</p>
        <h2 className="font-display text-3xl md:text-5xl">
          Reserve a <span className="text-gradient-gold">Table</span>
        </h2>
        <Divider />
        <p className="text-white/50 text-sm font-light mt-2">
          Planning a celebration? Let us set the table for you.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto bg-ink-card rounded-luxe-lg p-6 md:p-10 border border-white/5"
      >
        {submitted ? (
          <div className="flex flex-col items-center text-center py-10">
            <CheckCircle2 size={48} className="text-gold mb-4" />
            <h3 className="font-display text-2xl mb-2 text-white">Reservation Requested</h3>
            <p className="text-white/60 font-light">
              Thank you, {form.name.split(' ')[0] || 'Guest'}. Our team will confirm your table shortly on {form.phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Your full name"
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-gold/50 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Phone</label>
              <input
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="+91 00000 00000"
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-gold/50 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Guests</label>
              <select
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white focus:border-gold/50 outline-none transition-colors"
              >
                {[...Array(12)].map((_, i) => (
                  <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Date</label>
              <input
                required
                name="date"
                value={form.date}
                onChange={handleChange}
                type="date"
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white focus:border-gold/50 outline-none transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Time</label>
              <input
                required
                name="time"
                value={form.time}
                onChange={handleChange}
                type="time"
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white focus:border-gold/50 outline-none transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-white/50 uppercase tracking-wide mb-1.5 block">Message (optional)</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Special occasion, seating preference, etc."
                className="w-full bg-ink border border-white/10 rounded-luxe px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-gold/50 outline-none transition-colors resize-none"
              />
            </div>
            <button type="submit" className="sm:col-span-2 btn-gold py-3.5 rounded-luxe text-sm mt-2">
              Confirm Reservation
            </button>
          </form>
        )}
      </motion.div>
    </section>
  )
}
