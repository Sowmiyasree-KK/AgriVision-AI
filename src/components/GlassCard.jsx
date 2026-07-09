import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', delay = 0, onClick, noPad = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.4, 0, 0.2, 1] }}
      onClick={onClick}
      className={`glass rounded-2xl card-hover ${noPad ? '' : 'p-5'} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}
