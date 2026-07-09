import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, Play, RotateCcw, Gauge, Droplets, Route, Clock } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const weedPoints = [
  { x: 15, y: 20 }, { x: 55, y: 15 }, { x: 40, y: 45 },
  { x: 70, y: 35 }, { x: 25, y: 65 }, { x: 60, y: 70 },
  { x: 80, y: 55 }, { x: 35, y: 80 }, { x: 50, y: 25 },
]

// Simple TSP greedy path
function buildPath(points) {
  const path = [{ x: 5, y: 5 }]
  const remaining = [...points]
  let cur = path[0]
  while (remaining.length) {
    let best = 0, bestDist = Infinity
    remaining.forEach((p, i) => {
      const d = Math.hypot(p.x - cur.x, p.y - cur.y)
      if (d < bestDist) { bestDist = d; best = i }
    })
    cur = remaining.splice(best, 1)[0]
    path.push(cur)
  }
  path.push({ x: 5, y: 5 })
  return path
}

const sprayPath = buildPath([...weedPoints])

const pathString = sprayPath.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x}% ${p.y}%`).join(' ')

export default function DroneSpray() {
  const [simulating, setSimulating] = useState(false)
  const [droneIdx, setDroneIdx] = useState(0)
  const [completed, setCompleted] = useState(false)

  const startSim = () => {
    setSimulating(true)
    setDroneIdx(0)
    setCompleted(false)
  }

  useEffect(() => {
    if (!simulating) return
    if (droneIdx >= sprayPath.length - 1) {
      setSimulating(false); setCompleted(true); return
    }
    const timer = setTimeout(() => setDroneIdx(i => i + 1), 600)
    return () => clearTimeout(timer)
  }, [simulating, droneIdx])

  const reset = () => { setSimulating(false); setDroneIdx(0); setCompleted(false) }
  const dronePos = sprayPath[droneIdx]

  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="Drone Spray Planning"
        subtitle="AI-optimized spray path simulation"
        icon={Plane}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Field Spray Map</h3>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={startSim}
                disabled={simulating}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-black disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 0 15px rgba(16,185,129,0.4)' }}
              >
                <Play className="w-4 h-4" /> Start Simulation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={reset}
                className="px-3 py-2 rounded-xl text-sm text-emerald-400 bg-emerald-900/30 hover:bg-emerald-900/50"
              >
                <RotateCcw className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Field */}
          <div
            className="relative rounded-2xl overflow-hidden border border-emerald-800/40"
            style={{ height: 340, background: 'linear-gradient(135deg, #052e16 0%, #064e3b 100%)' }}
          >
            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              {[20,40,60,80].map(v => (
                <g key={v}>
                  <line x1={`${v}%`} y1="0" x2={`${v}%`} y2="100%" stroke="#10b981" strokeWidth="0.5" strokeDasharray="4,4" />
                  <line x1="0" y1={`${v}%`} x2="100%" y2={`${v}%`} stroke="#10b981" strokeWidth="0.5" strokeDasharray="4,4" />
                </g>
              ))}
            </svg>

            <svg className="absolute inset-0 w-full h-full">
              {/* Completed path segments */}
              {sprayPath.slice(0, droneIdx + 1).map((p, i) => {
                if (i === 0) return null
                const prev = sprayPath[i - 1]
                return (
                  <motion.line
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x1={`${prev.x}%`} y1={`${prev.y}%`}
                    x2={`${p.x}%`} y2={`${p.y}%`}
                    stroke="#10b981" strokeWidth="2" strokeDasharray="6,3"
                  />
                )
              })}

              {/* Future path */}
              {!completed && sprayPath.slice(droneIdx).map((p, i, arr) => {
                if (i === 0) return null
                const prev = arr[i - 1]
                return (
                  <line
                    key={`f${i}`}
                    x1={`${prev.x}%`} y1={`${prev.y}%`}
                    x2={`${p.x}%`} y2={`${p.y}%`}
                    stroke="#10b981" strokeWidth="1" strokeDasharray="4,6" opacity="0.25"
                  />
                )
              })}

              {/* Weed points */}
              {weedPoints.map((p, i) => (
                <g key={i}>
                  <circle cx={`${p.x}%`} cy={`${p.y}%`} r="6" fill="rgba(239,68,68,0.3)" stroke="#ef4444" strokeWidth="1.5" />
                  <circle cx={`${p.x}%`} cy={`${p.y}%`} r="2.5" fill="#ef4444" />
                </g>
              ))}

              {/* Drone */}
              <motion.g
                animate={{ x: `${dronePos.x}%`, y: `${dronePos.y}%` }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
              >
                <circle cx="0" cy="0" r="10" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.5" />
                <text x="-6" y="5" fontSize="12">🚁</text>
              </motion.g>
            </svg>

            {/* Legend */}
            <div className="absolute bottom-3 left-3 flex gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="text-emerald-600">Weed Point</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 bg-emerald-500" />
                <span className="text-emerald-600">Spray Path</span>
              </div>
            </div>

            {completed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="bg-emerald-500/20 backdrop-blur rounded-2xl px-8 py-4 border border-emerald-500/40 text-center">
                  <p className="text-emerald-300 text-lg font-bold">✓ Spray Complete</p>
                  <p className="text-emerald-600 text-sm mt-1">All {weedPoints.length} targets covered</p>
                </div>
              </motion.div>
            )}
          </div>
        </GlassCard>

        {/* Stats */}
        <div className="space-y-4">
          {[
            { icon: Route, label: 'Total Spray Distance', value: '1.24 km', color: '#10b981' },
            { icon: Droplets, label: 'Herbicide Required', value: '3.7 Liters', color: '#0ea5e9' },
            { icon: Gauge, label: 'Coverage', value: '94.6%', color: '#6366f1' },
            { icon: Clock, label: 'Est. Flight Time', value: '18 min', color: '#f59e0b' },
          ].map((s, i) => (
            <GlassCard key={s.label} delay={0.1 + i * 0.07}>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${s.color}20`, boxShadow: `0 0 12px ${s.color}40` }}
                >
                  <s.icon className="w-5 h-5" style={{ color: s.color }} />
                </div>
                <div>
                  <p className="text-emerald-600 text-xs">{s.label}</p>
                  <p className="text-white font-bold text-lg">{s.value}</p>
                </div>
              </div>
            </GlassCard>
          ))}

          <GlassCard delay={0.4}>
            <h4 className="text-emerald-400 text-sm font-semibold mb-2">Drone Specs</h4>
            {[
              ['Model', 'DJI Agras T40'],
              ['Speed', '7 m/s'],
              ['Spray Rate', '8 L/min'],
              ['Battery', '94%'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs py-1.5 border-b border-emerald-900/30">
                <span className="text-emerald-700">{k}</span>
                <span className="text-emerald-300">{v}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
