import { useState } from 'react'
import { motion } from 'framer-motion'
import { Map, Info } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

// Grid-based heatmap: 0=healthy, 1=medium, 2=high
const heatGrid = [
  [0,0,1,1,2,2,1,0,0,0],
  [0,1,1,2,2,2,2,1,0,0],
  [0,1,2,2,2,1,1,1,0,0],
  [0,0,1,2,1,1,0,0,0,0],
  [0,0,0,1,1,2,2,1,0,0],
  [0,0,0,0,1,2,2,2,1,0],
  [0,0,0,0,0,1,2,1,1,0],
  [0,0,0,0,0,0,1,1,0,0],
  [0,0,0,0,0,0,0,1,0,0],
  [0,0,0,0,0,0,0,0,0,0],
]

const cellColor = {
  0: { bg: 'rgba(16,185,129,0.25)', label: 'Healthy' },
  1: { bg: 'rgba(245,158,11,0.5)', label: 'Moderate' },
  2: { bg: 'rgba(239,68,68,0.7)', label: 'High' },
}

const zones = [
  { name: 'Zone A', level: 'High Infestation', count: 24, color: '#ef4444' },
  { name: 'Zone B', level: 'Moderate', count: 15, color: '#f59e0b' },
  { name: 'Zone C', level: 'Healthy', count: 3, color: '#10b981' },
  { name: 'Zone D', level: 'Moderate', count: 11, color: '#f59e0b' },
]

export default function WeedHeatmap() {
  const [hoveredCell, setHoveredCell] = useState(null)

  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="Weed Heatmap"
        subtitle="Interactive field density visualization"
        icon={Map}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Field Density Map</h3>
            <div className="flex items-center gap-4 text-xs">
              {Object.entries(cellColor).map(([k, v]) => (
                <div key={k} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm" style={{ background: v.bg }} />
                  <span className="text-emerald-600">{v.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Field boundary */}
          <div className="relative rounded-2xl overflow-hidden border border-emerald-800/40"
            style={{ background: 'rgba(11,61,46,0.3)' }}
          >
            {/* Grid */}
            <div className="grid gap-0.5 p-3" style={{ gridTemplateColumns: 'repeat(10,1fr)' }}>
              {heatGrid.map((row, ri) =>
                row.map((val, ci) => (
                  <motion.div
                    key={`${ri}-${ci}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (ri * 10 + ci) * 0.003 }}
                    onHoverStart={() => setHoveredCell({ ri, ci, val })}
                    onHoverEnd={() => setHoveredCell(null)}
                    whileHover={{ scale: 1.15, zIndex: 10 }}
                    className="aspect-square rounded-sm cursor-pointer transition-all"
                    style={{ background: cellColor[val].bg }}
                  />
                ))
              )}
            </div>

            {/* Compass */}
            <div className="absolute top-4 right-4 text-emerald-600 text-xs font-medium">N ↑</div>

            {/* Hover tooltip */}
            {hoveredCell && (
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur rounded-xl px-3 py-2 text-xs text-white">
                Cell [{hoveredCell.ri},{hoveredCell.ci}] — {cellColor[hoveredCell.val].label}
              </div>
            )}
          </div>

          {/* Scale bar */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-emerald-700 text-xs">0m</span>
            <div className="flex-1 h-1 rounded-full" style={{
              background: 'linear-gradient(90deg, #10b981, #f59e0b, #ef4444)'
            }} />
            <span className="text-emerald-700 text-xs">500m</span>
          </div>
        </GlassCard>

        {/* Zone summary */}
        <div className="space-y-4">
          <GlassCard delay={0.1}>
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-400" /> Zone Summary
            </h3>
            <div className="space-y-3">
              {zones.map((z, i) => (
                <motion.div
                  key={z.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-emerald-900/20"
                >
                  <div>
                    <p className="text-white text-sm font-medium">{z.name}</p>
                    <p className="text-xs" style={{ color: z.color }}>{z.level}</p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-black"
                    style={{ background: z.color }}
                  >
                    {z.count}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.2}>
            <h3 className="text-white font-semibold mb-3">Infestation Stats</h3>
            {[
              { label: 'High Risk Area', value: '18%', color: '#ef4444' },
              { label: 'Moderate Area', value: '31%', color: '#f59e0b' },
              { label: 'Healthy Area', value: '51%', color: '#10b981' },
            ].map((s, i) => (
              <div key={s.label} className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-600">{s.label}</span>
                  <span style={{ color: s.color }}>{s.value}</span>
                </div>
                <div className="h-1.5 bg-emerald-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: s.value }}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: s.color }}
                  />
                </div>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
