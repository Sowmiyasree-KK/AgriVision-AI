import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Wheat, Bell, User, Wifi, Calendar, Clock } from 'lucide-react'

export default function Header() {
  const [time, setTime] = useState(new Date())
  const [notif, setNotif] = useState(3)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const fmtTime = d => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const fmtDate = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="glass-header sticky top-0 z-40 flex items-center justify-between px-5"
      style={{ height: 58 }}
    >
      {/* ── Left: Brand ── */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center glow-sm flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#22C55E22,#38BDF822)', border: '1px solid rgba(56,189,248,0.25)' }}>
          <Wheat className="w-4 h-4" style={{ color: '#38BDF8' }} />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold tracking-wide" style={{ color: '#F8FAFC' }}>WEEDWISE</span>
            <span className="text-sm font-bold" style={{ color: '#38BDF8' }}>AI</span>
          </div>
          <p className="text-[10px] leading-none" style={{ color: '#475569' }}>
            AI Powered Precision Agriculture Platform
          </p>
        </div>

        {/* Online pill */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full ml-2"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.22)' }}>
          <div className="dot-pulse" style={{ width: 6, height: 6 }} />
          <span className="text-[11px] font-semibold" style={{ color: '#22C55E' }}>Online</span>
        </div>
      </div>

      {/* ── Right: status cluster ── */}
      <div className="flex items-center gap-3">
        {/* Date */}
        <div className="hidden lg:flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" style={{ color: '#475569' }} />
          <span className="text-xs" style={{ color: '#64748b' }}>{fmtDate(time)}</span>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-px h-4" style={{ background: 'rgba(56,189,248,0.12)' }} />

        {/* Clock */}
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" style={{ color: '#38BDF8' }} />
          <span className="text-xs font-mono tabular-nums" style={{ color: '#94A3B8' }}>{fmtTime(time)}</span>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-4" style={{ background: 'rgba(56,189,248,0.12)' }} />

        {/* System status */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
          style={{ background: 'rgba(19,47,69,0.8)', border: '1px solid rgba(56,189,248,0.14)' }}>
          <Wifi className="w-3.5 h-3.5" style={{ color: '#38BDF8' }} />
          <span className="text-[11px] font-medium" style={{ color: '#7dd3fc' }}>System Online</span>
        </div>

        {/* Notification bell */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setNotif(0)}
          className="relative w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(19,47,69,0.8)', border: '1px solid rgba(56,189,248,0.14)' }}
        >
          <Bell className="w-4 h-4" style={{ color: '#94A3B8' }} />
          {notif > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
              style={{ background: '#EF4444', color: '#fff' }}>
              {notif}
            </span>
          )}
        </motion.button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs"
          style={{
            background: 'linear-gradient(135deg,#38BDF8,#22C55E)',
            color: '#071B2A',
            boxShadow: '0 0 10px rgba(56,189,248,0.3)',
          }}>
          WA
        </div>
      </div>
    </motion.header>
  )
}
