import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ScanSearch, Map, Plane,
  Activity, BarChart3, FileText, Leaf, ChevronLeft, ChevronRight
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'detection', label: 'Weed Detection', icon: ScanSearch },
  { id: 'heatmap', label: 'Weed Heatmap', icon: Map },
  { id: 'drone', label: 'Drone Spray', icon: Plane },
  { id: 'sensors', label: 'Sensor Monitor', icon: Activity },
  { id: 'analytics', label: 'AI Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileText },
]

export default function Sidebar({ activePage, setActivePage, open, setOpen }) {
  return (
    <motion.aside
      animate={{ width: open ? 240 : 72 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex-shrink-0 flex flex-col glass-dark border-r border-emerald-900/40 z-50"
      style={{ height: '100vh' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-emerald-900/40">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0 glow-green">
          <Leaf className="w-5 h-5 text-emerald-400" />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-emerald-400 font-bold text-sm tracking-widest glow-text">WEEDWISE</p>
              <p className="text-emerald-600 text-xs">AI PLATFORM</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-hidden">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <motion.button
              key={id}
              onClick={() => setActivePage(id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-left ${
                active
                  ? 'bg-emerald-500/20 text-emerald-300 glow-green'
                  : 'text-emerald-700 hover:bg-emerald-900/30 hover:text-emerald-400'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-emerald-400' : ''}`} />
              <AnimatePresence>
                {open && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1 h-5 rounded-full bg-emerald-400 flex-shrink-0"
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg glow-green z-10"
      >
        {open ? <ChevronLeft className="w-3 h-3 text-black" /> : <ChevronRight className="w-3 h-3 text-black" />}
      </button>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-emerald-900/40">
        <AnimatePresence>
          {open && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="text-xs text-emerald-600 text-center"
            >
              v2.0 · 2026
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
