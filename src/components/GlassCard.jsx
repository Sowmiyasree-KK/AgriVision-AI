import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', delay = 0, onClick, noPad = false, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay, ease: [0.4, 0, 0.2, 1] }}
      onClick={onClick}
      className={`glass card-hover ${noPad ? '' : 'p-5'} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={accent ? { boxShadow: `0 0 0 1px ${accent}28, 0 8px 32px rgba(0,0,0,0.35)` } : undefined}
    >
      {children}
    </motion.div>
  )
}
