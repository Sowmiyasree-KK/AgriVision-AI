import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ScanSearch, Map, Plane,
  BarChart3, FileText, ChevronLeft, ChevronRight, Wheat
} from 'lucide-react'

const navItems = [
  { id: 'dashboard',  label: 'Overview',       icon: LayoutDashboard },
  { id: 'detection',  label: 'Weed Detection', icon: ScanSearch },
  { id: 'heatmap',    label: 'Weed Heatmap',   icon: Map },
  { id: 'drone',      label: 'Drone Spray',    icon: Plane },
  { id: 'analytics',  label: 'AI Analytics',   icon: BarChart3 },
  { id: 'reports',    label: 'Reports',        icon: FileText },
]

export default function Sidebar({ activePage, setActivePage, open, setOpen }) {
  return (
    <motion.aside
      animate={{ width: open ? 224 : 64 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex-shrink-0 flex flex-col glass-dark z-50"
      style={{ height: '100vh' }}
    >
      {/* ── Logo row ── */}
      <div className="flex items-center gap-3 px-3.5 border-b"
        style={{ height: 58, borderColor: 'rgba(56,189,248,0.1)' }}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 glow-sm"
          style={{
            background: 'linear-gradient(135deg,rgba(34,197,94,0.18),rgba(56,189,248,0.18))',
            border: '1px solid rgba(56,189,248,0.25)',
          }}>
          <Wheat className="w-4 h-4" style={{ color: '#38BDF8' }} />
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div key="brand"
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}>
              <p className="font-bold text-xs tracking-[0.14em] leading-none" style={{ color: '#F8FAFC' }}>
                WEEDWISE
              </p>
              <p className="text-[9px] mt-0.5 tracking-widest font-medium" style={{ color: '#38BDF8' }}>
                AI PLATFORM
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Section label ── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.p key="nav-lbl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="section-title px-4 pt-5 pb-2">
            Main Menu
          </motion.p>
        )}
      </AnimatePresence>
      {!open && <div className="pt-4" />}

      {/* ── Nav items ── */}
      <nav className="flex-1 px-2 space-y-0.5 overflow-hidden">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <motion.button
              key={id}
              onClick={() => setActivePage(id)}
              whileTap={{ scale: 0.96 }}
              title={!open ? label : undefined}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-left relative nav-item"
              style={{
                color: active ? '#38BDF8' : '#475569',
                background: active ? 'rgba(56,189,248,0.1)' : 'transparent',
                border: active ? '1px solid rgba(56,189,248,0.18)' : '1px solid transparent',
                boxShadow: active ? '0 0 14px rgba(56,189,248,0.1)' : 'none',
              }}
            >
              {/* active left bar */}
              {active && (
                <motion.div layoutId="nav-bar"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                  style={{ background: '#38BDF8', boxShadow: '0 0 6px #38BDF8' }}
                  transition={{ duration: 0.2, ease: [0.4,0,0.2,1] }}
                />
              )}

              <Icon style={{ width: 17, height: 17, flexShrink: 0, color: active ? '#38BDF8' : '#475569' }} />

              <AnimatePresence initial={false}>
                {open && (
                  <motion.span key="lbl"
                    initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 0.16 }}
                    className="text-[13px] font-medium whitespace-nowrap"
                    style={{ color: active ? '#F8FAFC' : '#64748b' }}>
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>

              {active && open && (
                <motion.div layoutId="nav-pill"
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: '#38BDF8', boxShadow: '0 0 5px #38BDF8' }}
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* ── Footer ── */}
      <div className="px-3 py-4 border-t" style={{ borderColor: 'rgba(56,189,248,0.1)' }}>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div key="f-open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2">
              <div className="dot-pulse" style={{ width: 6, height: 6 }} />
              <span className="text-[10px]" style={{ color: '#334155' }}>v2.0 · 2026</span>
            </motion.div>
          ) : (
            <motion.div key="f-closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex justify-center">
              <div className="dot-pulse" style={{ width: 6, height: 6 }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Toggle button ── */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
        className="absolute -right-3 top-[72px] w-6 h-6 rounded-full flex items-center justify-center z-20"
        style={{
          background: 'linear-gradient(135deg,#38BDF8,#22C55E)',
          boxShadow: '0 0 12px rgba(56,189,248,0.5)',
        }}>
        {open
          ? <ChevronLeft className="w-3 h-3" style={{ color: '#071B2A' }} />
          : <ChevronRight className="w-3 h-3" style={{ color: '#071B2A' }} />
        }
      </motion.button>
    </motion.aside>
  )
}
