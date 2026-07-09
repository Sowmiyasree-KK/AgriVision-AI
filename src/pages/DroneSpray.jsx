import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, Play, RotateCcw, Gauge, Droplets, Route, Clock, Download } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const weedPoints = [
  { x: 15, y: 20 }, { x: 55, y: 15 }, { x: 40, y: 45 },
  { x: 70, y: 35 }, { x: 25, y: 65 }, { x: 60, y: 70 },
  { x: 80, y: 55 }, { x: 35, y: 80 }, { x: 50, y: 25 },
]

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

const specs = [
  { icon: Route,    label: 'Total Spray Distance',   value: '1.24 km',  color: '#10b981' },
  { icon: Droplets, label: 'Herbicide Required',       value: '3.7 L',    color: '#0ea5e9' },
  { icon: Gauge,    label: 'Coverage',                 value: '94.6%',   color: '#6366f1' },
  { icon: Clock,    label: 'Est. Flight Time',         value: '18 min',  color: '#f59e0b' },
]

export default function DroneSpray() {
  const [simulating, setSimulating] = useState(false)
  const [droneIdx, setDroneIdx]     = useState(0)
  const [completed, setCompleted]   = useState(false)

  const startSim = () => { setSimulating(true); setDroneIdx(0); setCompleted(false) }
  const reset    = () => { setSimulating(false); setDroneIdx(0); setCompleted(false) }

  useEffect(() => {
    if (!simulating) return
    if (droneIdx >= sprayPath.length - 1) { setSimulating(false); setCompleted(true); return }
    const t = setTimeout(() => setDroneIdx(i => i + 1), 580)
    return () => clearTimeout(t)
  }, [simulating, droneIdx])

  const dronePos = sprayPath[droneIdx]

  const exportCoords = () => {
    const rows = ['ID,X,Y,Spray_Target',
      ...weedPoints.map((p, i) => `${i + 1},${p.x},${p.y},true`)
    ].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([rows], { type: 'text/csv' }))
    a.download = 'drone_coordinates.csv'; a.click()
  }

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Drone Spray Planning"
        subtitle="AI-optimized greedy TSP path with real-time simulation"
        icon={Plane}
        actions={
          <motion.button whileTap={{ scale: 0.96 }} onClick={exportCoords}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs btn-ghost">
            <Download className="w-3.5 h-3.5" /> Download Coords
          </motion.button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map — 2/3 width */}
        <GlassCard className="lg:col-span-2" noPad>
          <div className="flex items-center justify-between p-4 pb-0">
            <p className="text-white font-semibold text-sm">Field Spray Map</p>
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={startSim}
                disabled={simulating}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs btn-primary disabled:opacity-40"
              >
                <Play className="w-3.5 h-3.5" /> Start Simulation
              </motion.button>
              <motion.button whileTap={{ scale: 0.95 }} onClick={reset}
                className="w-7 h-7 rounded-lg btn-ghost flex items-center justify-center">
                <RotateCcw className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          <div
            className="relative m-4 rounded-xl overflow-hidden"
            style={{
              height: 340,
              background: 'linear-gradient(135deg, #030e07 0%, #052a16 60%, #040c08 100%)',
              border: '1px solid rgba(16,185,129,0.12)',
            }}
          >
            {/* Grid */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
              {[20,40,60,80].map(v => (
                <g key={v}>
                  <line x1={`${v}%`} y1="0" x2={`${v}%`} y2="100%" stroke="#10b981" strokeWidth="0.5" strokeDasharray="3,5" />
                  <line x1="0" y1={`${v}%`} x2="100%" y2={`${v}%`} stroke="#10b981" strokeWidth="0.5" strokeDasharray="3,5" />
                </g>
              ))}
            </svg>

            <svg className="absolute inset-0 w-full h-full">
              {/* Future path */}
              {!completed && sprayPath.slice(droneIdx).map((p, i, arr) => {
                if (i === 0) return null
                const prev = arr[i - 1]
                return (
                  <line key={`f${i}`}
                    x1={`${prev.x}%`} y1={`${prev.y}%`}
                    x2={`${p.x}%`}    y2={`${p.y}%`}
                    stroke="#10b981" strokeWidth="1" strokeDasharray="4,6" opacity="0.18"
                  />
                )
              })}

              {/* Completed path */}
              {sprayPath.slice(0, droneIdx + 1).map((p, i) => {
                if (i === 0) return null
                const prev = sprayPath[i - 1]
                return (
                  <motion.line key={i}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    x1={`${prev.x}%`} y1={`${prev.y}%`}
                    x2={`${p.x}%`}    y2={`${p.y}%`}
                    stroke="#10b981" strokeWidth="2"
                    strokeDasharray="6,3"
                    style={{ filter: 'drop-shadow(0 0 3px rgba(16,185,129,0.6))' }}
                  />
                )
              })}

              {/* Weed targets */}
              {weedPoints.map((p, i) => (
                <g key={i}>
                  <circle cx={`${p.x}%`} cy={`${p.y}%`} r="7"
                    fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1.5"
                    style={{ filter: 'drop-shadow(0 0 4px rgba(239,68,68,0.4))' }}
                  />
                  <circle cx={`${p.x}%`} cy={`${p.y}%`} r="2.5" fill="#ef4444" />
                </g>
              ))}

              {/* Drone */}
              <motion.g
                animate={{ x: `${dronePos.x}%`, y: `${dronePos.y}%` }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
              >
                <circle cx="0" cy="0" r="12"
                  fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.6))' }}
                />
                <text x="-7" y="5" fontSize="13">🚁</text>
              </motion.g>
            </svg>

            {/* Legend */}
            <div className="absolute bottom-3 left-3 flex gap-4 text-[10px]">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-emerald-700">Target</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 bg-emerald-500 rounded" />
                <span className="text-emerald-700">Spray Path</span>
              </div>
            </div>

            {/* Complete overlay */}
            <AnimatePresence>
              {completed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center backdrop-blur-sm"
                >
                  <div className="text-center px-8 py-5 rounded-2xl"
                    style={{ background: 'rgba(4,14,10,0.85)', border: '1px solid rgba(16,185,129,0.3)' }}>
                    <div className="text-2xl mb-2">✅</div>
                    <p className="text-emerald-300 font-bold">Spray Mission Complete</p>
                    <p className="text-emerald-700 text-xs mt-1">All {weedPoints.length} targets covered</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>

        {/* Side panel */}
        <div className="flex flex-col gap-3">
          {/* Metric cards */}
          {specs.map((s, i) => (
            <GlassCard key={s.label} delay={0.06 + i * 0.06}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                  <s.icon className="w-4 h-4" style={{ color: s.color }} />
                </div>
                <div>
                  <p className="section-title">{s.label}</p>
                  <p className="text-white font-bold text-base leading-tight mt-0.5">{s.value}</p>
                </div>
              </div>
            </GlassCard>
          ))}

          {/* Drone specs */}
          <GlassCard delay={0.3}>
            <p className="text-emerald-400 text-xs font-semibold mb-3">Drone Specifications</p>
            {[
              ['Model',      'DJI Agras T40'],
              ['Speed',      '7 m/s'],
              ['Spray Rate', '8 L/min'],
              ['Battery',    '94%'],
              ['Altitude',   '3–5 m'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center py-1.5"
                style={{ borderBottom: '1px solid rgba(16,185,129,0.07)' }}>
                <span className="text-emerald-800 text-xs">{k}</span>
                <span className="text-emerald-300 text-xs font-medium">{v}</span>
              </div>
            ))}
          </GlassCard>

          {/* Coordinates table */}
          <GlassCard delay={0.35}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-semibold text-xs">Target Coordinates</p>
              <motion.button whileTap={{ scale: 0.95 }} onClick={exportCoords}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] btn-primary">
                <Download className="w-3 h-3" /> CSV
              </motion.button>
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: 160 }}>
              <table className="w-full text-[10px]">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.1)' }}>
                    <th className="py-1 px-1 text-left section-title">ID</th>
                    <th className="py-1 px-1 text-left section-title">X</th>
                    <th className="py-1 px-1 text-left section-title">Y</th>
                  </tr>
                </thead>
                <tbody>
                  {weedPoints.map((p, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(16,185,129,0.05)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td className="py-1 px-1 text-emerald-500 font-mono">#{i + 1}</td>
                      <td className="py-1 px-1 text-emerald-200 tabular-nums">{p.x}</td>
                      <td className="py-1 px-1 text-emerald-200 tabular-nums">{p.y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
