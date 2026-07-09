import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Map, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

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
  0: { bg: 'rgba(16,185,129,0.22)',  border: 'rgba(16,185,129,0.3)',  label: 'Healthy',  text: '#10b981' },
  1: { bg: 'rgba(245,158,11,0.45)',  border: 'rgba(245,158,11,0.5)',  label: 'Moderate', text: '#f59e0b' },
  2: { bg: 'rgba(239,68,68,0.65)',   border: 'rgba(239,68,68,0.7)',   label: 'High',     text: '#ef4444' },
}

export default function WeedHeatmap() {
  const [hoveredCell, setHoveredCell] = useState(null)
  const [zoom, setZoom]     = useState(1)
  const [pan, setPan]       = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [dragStart, setDragStart] = useState(null)
  const mapRef = useRef()

  const handleZoomIn  = () => setZoom(z => Math.min(z + 0.25, 3))
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.25, 0.75))
  const handleReset   = () => { setZoom(1); setPan({ x: 0, y: 0 }) }

  const onMouseDown = (e) => {
    setDragging(true)
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }
  const onMouseMove = (e) => {
    if (!dragging || !dragStart) return
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
  }
  const onMouseUp = () => { setDragging(false); setDragStart(null) }

  const onWheel = (e) => {
    e.preventDefault()
    setZoom(z => Math.min(Math.max(z - e.deltaY * 0.001, 0.75), 3))
  }

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Weed Heatmap"
        subtitle="Interactive field density visualization with zoom & pan"
        icon={Map}
        actions={
          <div className="flex items-center gap-2">
            <motion.button whileTap={{ scale: 0.95 }} onClick={handleZoomIn}
              className="w-8 h-8 rounded-lg btn-ghost flex items-center justify-center">
              <ZoomIn className="w-4 h-4" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={handleZoomOut}
              className="w-8 h-8 rounded-lg btn-ghost flex items-center justify-center">
              <ZoomOut className="w-4 h-4" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={handleReset}
              className="w-8 h-8 rounded-lg btn-ghost flex items-center justify-center">
              <RotateCcw className="w-4 h-4" />
            </motion.button>
            <span className="text-emerald-700 text-xs tabular-nums px-2 py-1 rounded-lg"
              style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.1)' }}>
              {Math.round(zoom * 100)}%
            </span>
          </div>
        }
      />

      {/* Full-width heatmap card */}
      <GlassCard noPad>
        <div className="p-4 pb-2 flex items-center justify-between">
          <p className="text-white font-semibold text-sm">Field Density Map</p>
          {/* Legend */}
          <div className="flex items-center gap-4">
            {Object.values(cellColor).map(v => (
              <div key={v.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm" style={{ background: v.bg, border: `1px solid ${v.border}` }} />
                <span className="text-xs font-medium" style={{ color: v.text }}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Map viewport */}
        <div
          ref={mapRef}
          className="relative overflow-hidden"
          style={{
            height: 480,
            background: 'linear-gradient(135deg, rgba(4,14,10,0.8) 0%, rgba(6,20,14,0.9) 100%)',
            cursor: dragging ? 'grabbing' : 'grab',
            borderRadius: '0 0 16px 16px',
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onWheel={onWheel}
        >
          {/* Background field texture */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, #10b981 0, #10b981 1px, transparent 0, transparent 50%),repeating-linear-gradient(90deg, #10b981 0, #10b981 1px, transparent 0, transparent 50%)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Pannable/zoomable content */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: dragging ? 'none' : 'transform 0.15s ease',
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 32,
            }}
          >
            {/* Field boundary outline */}
            <div
              style={{
                border: '2px solid rgba(16,185,129,0.25)',
                borderRadius: 16,
                padding: 12,
                background: 'rgba(4,14,10,0.5)',
                boxShadow: '0 0 40px rgba(16,185,129,0.05) inset',
                width: '100%',
                maxWidth: 560,
              }}
            >
              <div
                className="grid gap-1"
                style={{ gridTemplateColumns: 'repeat(10,1fr)' }}
              >
                {heatGrid.map((row, ri) =>
                  row.map((val, ci) => (
                    <motion.div
                      key={`${ri}-${ci}`}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (ri * 10 + ci) * 0.002, duration: 0.2 }}
                      onHoverStart={() => setHoveredCell({ ri, ci, val })}
                      onHoverEnd={() => setHoveredCell(null)}
                      whileHover={{ scale: 1.12, zIndex: 10 }}
                      className="rounded cursor-pointer"
                      style={{
                        aspectRatio: '1',
                        background: cellColor[val].bg,
                        border: `1px solid ${cellColor[val].border}`,
                        boxShadow: val === 2 ? '0 0 6px rgba(239,68,68,0.3)' :
                                   val === 1 ? '0 0 4px rgba(245,158,11,0.2)' : 'none',
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Compass */}
          <div className="absolute top-4 right-4 text-emerald-600 text-xs font-medium"
            style={{ background: 'rgba(4,14,10,0.7)', padding: '4px 8px', borderRadius: 6 }}>
            N ↑
          </div>

          {/* Hover tooltip */}
          <AnimatePresence>
            {hoveredCell && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-4 left-4 backdrop-blur-md rounded-xl px-3 py-2 text-xs pointer-events-none"
                style={{ background: 'rgba(4,14,10,0.9)', border: '1px solid rgba(16,185,129,0.2)' }}
              >
                <span className="text-emerald-600 font-mono">
                  [{hoveredCell.ri},{hoveredCell.ci}]
                </span>
                <span className="mx-1.5 text-emerald-900">·</span>
                <span style={{ color: cellColor[hoveredCell.val].text }}>
                  {cellColor[hoveredCell.val].label}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pan hint */}
          <div className="absolute bottom-4 right-4 text-[10px] text-emerald-900">
            Drag to pan · Scroll to zoom
          </div>
        </div>

        {/* Scale bar */}
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="text-emerald-800 text-[11px] tabular-nums">0 m</span>
          <div className="flex-1 h-1 rounded-full overflow-hidden"
            style={{ background: 'rgba(16,185,129,0.08)' }}>
            <div className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg,#10b981 0%,#f59e0b 50%,#ef4444 100%)' }} />
          </div>
          <span className="text-emerald-800 text-[11px] tabular-nums">500 m</span>
        </div>
      </GlassCard>
    </div>
  )
}
