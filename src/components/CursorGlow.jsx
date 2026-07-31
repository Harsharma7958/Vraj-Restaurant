import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 })
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    setIsDesktop(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  if (!isDesktop) return null

  return (
    <motion.div
      className="cursor-glow"
      animate={{ left: pos.x, top: pos.y }}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.5 }}
    />
  )
}
