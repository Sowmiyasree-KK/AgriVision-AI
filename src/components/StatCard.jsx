import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

function AnimatedNumber({ value }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, v => {
    // keep original formatting
    if (typeof value === 'string') return value
    return Math.round(v).toLocaleString()
  })
  const ref = useRef(null)

  useEffect(() => {
    const num = parseFloat(String(value).replace(/,/g, ''))
    if (isNaN(num)) return
    const ctrl = animate(mv, num, { duration: 1.4, ease: [0.16, 1, 0.3, 1] })
    return ctrl.stop
  }, [value])

  return <motion.span>{typeof value === 'string' ? value : rounded}</motion.span>
}

export default function StatCard({ icon: Icon, label, value, unit, color, trend, delay = 0 }) {
  const trendUp = trend >= 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay, ease: [0.4, 0, 0.2, 1] }}
      className="glass card-hover relative overflow-hidden p-4"
      style={{ borderRadius: 18 }}
    >
      {/* top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[18px]"
        style={{ background: `linear-gradient(90deg, ${color}00, ${color}, ${color}00)` }} />
      {/* ambient radial glow */}
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-3xl opacity-[0.14] pointer-events-none"
        style={{ background: color }} />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{
              background: `${color}18`,
              border: `1px solid ${color}30`,
              boxShadow: `0 0 14px ${color}25`,
            }}>
            <Icon style={{ color, width: 18, height: 18 }} />
          </div>
          {trend !== undefined && (
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${trendUp ? 'badge-success' : 'badge-danger'}`}>
              {trendUp ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
        <p className="section-title mb-1.5">{label}</p>
        <p className="stat-value">
          <AnimatedNumber value={value} />
          {unit && <span className="text-sm font-medium ml-1" style={{ color: `${color}bb` }}>{unit}</span>}
        </p>
      </div>
    </motion.div>
  )
}
