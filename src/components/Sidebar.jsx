import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ScanSearch, Map, Plane,
  BarChart3, FileText, Leaf, ChevronLeft, ChevronRight
} from 'lucide-react'

const navItems = [
  { id: 'dashboard',  label: 'Overview',       icon: LayoutDashboard },
  { id: 'detection',  label: 'Weed Detection', icon: ScanSearch },
  { id: 'heatmap',    label: 'Weed Heatmap',   icon: Map },
  { id: 'drone',      label: 'Drone Spray',    icon: Plane },
  { id: 'analytics',  label: 'AI Analytics',   icon: BarChart3 },
  { id: 'reports',    label: 'Reports',         icon: FileText },
]

export default function Sidebar({ activePage, setActivePage, open, setOpen }) {
  return (
    <motion.aside
      animate={{ width: open ? 220 : 64 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex-shrink-0 flex flex-col glass-dark z-50"
      style={{ height: '100vh', borderRight: '1px solid rgba(16,185,129,0.09)' }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-3.5 border-b"
        style={{ height: 56, borderColor: 'rgba(16,185,129,0.09)' }}
      >
        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 flex items-center justify-center flex-shrink-0"
          style={{ boxShadow: '0 0 12px rgba(16,185,129,0.25)' }}
        >
          <Leaf className="w-4 h-4 text-emerald-400" />
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="brand"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              <p className="text-emerald-300 font-bold text-xs tracking-[0.15em] leading-none">WEEDWISE</p>
              <p className="text-emerald-700 text-[10px] mt-0.5 tracking-widest">AI PLATFORM</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Section label */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            key="nav-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="section-title px-4 pt-5 pb-2"
          >
            Navigation
          </motion.p>
        )}
      </AnimatePresence>
      {!open && <div className="pt-4" />}

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-0.5 overflow-hidden">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <motion.button
              key={id}
              onClick={() => setActivePage(id)}
              whileTap={{ scale: 0.97 }}
              title={!open ? label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-150 text-left relative group ${
                active
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'text-emerald-800 hover:bg-emerald-900/25 hover:text-emerald-500'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="activeBg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.2)' }}
                  transition={{ duration: 0.2, ease: [0.4,0,0.2,1] }}
                />
              )}
              <Icon className={`w-4.5 h-4.5 flex-shrink-0 relative z-10 transition-colors ${active ? 'text-emerald-400' : 'text-current'}`}
                style={{ width: 18, height: 18 }}
              />
              <AnimatePresence initial={false}>
                {open && (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="text-[13px] font-medium whitespace-nowrap relative z-10"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && open && (
                <motion.div
                  layoutId="activePill"
                  className="ml-auto w-1 h-4 rounded-full bg-emerald-400 flex-shrink-0 relative z-10"
                  style={{ boxShadow: '0 0 6px #10b981' }}
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Version footer */}
      <div className="px-3 py-4 border-t" style={{ borderColor: 'rgba(16,185,129,0.09)' }}>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="footer-open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="dot-pulse flex-shrink-0" style={{ width: 6, height: 6 }} />
              <span className="text-[11px] text-emerald-800">System v2.0 · 2026</span>
            </motion.div>
          ) : (
            <motion.div
              key="footer-closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <div className="dot-pulse" style={{ width: 6, height: 6 }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse toggle */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -right-3 top-14 w-6 h-6 rounded-full flex items-center justify-center z-20"
        style={{
          background: 'linear-gradient(135deg,#10b981,#059669)',
          boxShadow: '0 0 10px rgba(16,185,129,0.5)',
        }}
      >
        {open
          ? <ChevronLeft className="w-3 h-3 text-black" />
          : <ChevronRight className="w-3 h-3 text-black" />
        }
      </motion.button>
    </motion.aside>
  )
}
