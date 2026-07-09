import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Leaf, Wifi, Clock, Calendar } from 'lucide-react'

export default function Header({ sidebarOpen }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const fmt = (d) => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const fmtDate = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-header sticky top-0 z-40 flex items-center justify-between px-6 py-3"
      style={{ height: 56 }}
    >
      {/* Left — brand */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center glow-green-sm">
          <Leaf className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <span className="text-white font-bold text-sm tracking-wide">WEEDWISE </span>
          <span className="text-emerald-400 font-bold text-sm">AI</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 ml-3 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="dot-pulse" />
          <span className="text-emerald-400 text-xs font-medium">AI Online</span>
        </div>
      </div>

      {/* Right — time & status */}
      <div className="flex items-center gap-5">
        <div className="hidden lg:flex items-center gap-2 text-xs text-emerald-600">
          <Calendar className="w-3.5 h-3.5" />
          <span>{fmtDate(time)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-emerald-300 tabular-nums">{fmt(time)}</span>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-emerald-800/40">
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-400 text-xs font-medium">Connected</span>
        </div>
      </div>
    </motion.header>
  )
}
