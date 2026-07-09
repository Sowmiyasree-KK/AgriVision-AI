import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, unit, color, trend, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3, boxShadow: `0 8px 32px ${color}30` }}
      className="glass rounded-2xl p-5 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5 rounded-2xl"
        style={{ background: `radial-gradient(circle at top right, ${color}, transparent)` }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${color}20`, boxShadow: `0 0 12px ${color}40` }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          {trend !== undefined && (
            <span className={`text-xs px-2 py-1 rounded-full ${trend >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
        <p className="text-emerald-600 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">
          {value}<span className="text-sm text-emerald-500 ml-1">{unit}</span>
        </p>
      </div>
    </motion.div>
  )
}
