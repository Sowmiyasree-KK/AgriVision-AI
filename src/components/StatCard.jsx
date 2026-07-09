import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, unit, color, trend, delay = 0, subtitle }) {
  const trendUp = trend >= 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.4, 0, 0.2, 1] }}
      className="glass rounded-2xl p-4 relative overflow-hidden card-hover"
    >
      {/* ambient glow */}
      <div
        className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: color }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${color}18`, border: `1px solid ${color}30` }}
          >
            <Icon className="w-4.5 h-4.5" style={{ color, width: 18, height: 18 }} />
          </div>
          {trend !== undefined && (
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
              trendUp ? 'badge-success' : 'badge-danger'
            }`}>
              {trendUp ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
        <p className="section-title mb-1.5">{label}</p>
        <p className="stat-value">
          {value}
          {unit && <span className="text-sm font-medium ml-1" style={{ color: `${color}cc` }}>{unit}</span>}
        </p>
        {subtitle && <p className="text-[11px] text-emerald-700 mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  )
}
