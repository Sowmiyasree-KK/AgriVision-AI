import { motion } from 'framer-motion'

export default function PageHeader({ title, subtitle, icon: Icon, actions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className="flex items-center justify-between mb-5"
    >
      <div className="flex items-center gap-3.5">
        {Icon && (
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'rgba(56,189,248,0.1)',
              border: '1px solid rgba(56,189,248,0.22)',
              boxShadow: '0 0 16px rgba(56,189,248,0.18)',
            }}>
            <Icon className="w-5 h-5" style={{ color: '#38BDF8' }} />
          </div>
        )}
        <div>
          <h1 className="text-lg font-bold leading-tight" style={{ color: '#F8FAFC', letterSpacing: '-0.02em' }}>{title}</h1>
          {subtitle && <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </motion.div>
  )
}
