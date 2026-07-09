import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Map, ZoomIn, ZoomOut, RotateCcw, Crosshair, Info } from 'lucide-react'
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

const cellMeta = {
  0: { bg: 'rgba(34,197,94,0.22)',  border: 'rgba(34,197,94,0.32)',   label: 'Healthy',  text: '#22C55E', conf: 0.12, time: '08:41 AM' },
  1: { bg: 'rgba(245,158,11,0.42)', border: 'rgba(245,158,11,0.5)',   label: 'Moderate', text: '#F59E0B', conf: 0.55, time: '09:03 AM' },
  2: { bg: 'rgba(239,68,68,0.62)',  border: 'rgba(239,68,68,0.72)',   label: 'High',     text: '#EF4444', conf: 0.89, time: '09:21 AM' },
}

// pre-compute weed counts per cell level for the details panel
const weedCountMap = { 0: 0, 1: 3, 2: 8 }
const bbSizeMap    = { 0: null, 1: '42×38', 2: '54×46' }

export default function WeedHeatmap() {
  const [selected, setSelected]     = useState(null)   // { ri, ci, val }
  const [hovered, setHovered]       = useState(null)
  const [zoom, setZoom]             = useState(1)
  const [pan, setPan]               = useState({ x: 0, y: 0 })
  const [dragging, setDragging]     = useState(false)
  const [dragStart, setDragStart]   = useState(null)
  const mapRef = useRef()

  const handleZoomIn  = () => setZoom(z => Math.min(z + 0.3, 3.5))
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.3, 0.6))
  const handleReset   = () => { setZoom(1); setPan({ x: 0, y: 0 }) }

  const onMouseDown = e => { setDragging(true); setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y }) }
  const onMouseMove = e => { if (!dragging || !dragStart) return; setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }) }
  const onMouseUp   = () => { setDragging(false); setDragStart(null) }
  const onWheel     = e => { e.preventDefault(); setZoom(z => Math.min(Math.max(z - e.deltaY * 0.0012, 0.6), 3.5)) }

  const sel = selected ? cellMeta[selected.val] : null

  return (
    <div className="p-5 space-y-4">
      <PageHeader
        title="Weed Heatmap"
        subtitle="Interactive field density visualization · drag to pan · scroll to zoom"
        icon={Map}
        actions={
          <div className="flex items-center gap-2">
            <motion.button whileTap={{ scale: 0.94 }} onClick={handleZoomIn}
              className="w-8 h-8 rounded-xl btn-ghost flex items-center justify-center">
              <ZoomIn className="w-4 h-4" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.94 }} onClick={handleZoomOut}
              className="w-8 h-8 rounded-xl btn-ghost flex items-center justify-center">
              <ZoomOut className="w-4 h-4" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.94 }} onClick={handleReset}
              className="w-8 h-8 rounded-xl btn-ghost flex items-center justify-center">
              <RotateCcw className="w-4 h-4" />
            </motion.button>
            <div className="px-2.5 py-1.5 rounded-lg text-xs font-mono tabular-nums"
              style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.14)', color: '#38BDF8' }}>
              {Math.round(zoom * 100)}%
            </div>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ minHeight: 520 }}>
        {/* ── Heatmap (80% width = 3/4 columns) ── */}
        <GlassCard className="lg:col-span-3" noPad>
          {/* Card header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b"
            style={{ borderColor: 'rgba(56,189,248,0.1)' }}>
            <p className="card-title">Field Density Map</p>
            {/* Legend */}
            <div className="flex items-center gap-5">
              {Object.values(cellMeta).map(v => (
                <div key={v.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ background: v.bg, border: `1px solid ${v.border}` }} />
                  <span className="text-xs font-medium" style={{ color: v.text }}>{v.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Viewport */}
          <div
            ref={mapRef}
            className="relative overflow-hidden"
            style={{
              height: 'calc(100% - 52px)',
              minHeight: 460,
              background: 'linear-gradient(135deg, #050e18 0%, #071525 100%)',
              cursor: dragging ? 'grabbing' : 'grab',
              borderRadius: '0 0 18px 18px',
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onWheel={onWheel}
          >
            {/* dot grid bg */}
            <div className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(56,189,248,0.06) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }} />

            {/* panning/zooming layer */}
            <div style={{
              position: 'absolute', inset: 0,
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: dragging ? 'none' : 'transform 0.15s ease',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 32,
            }}>
              {/* Field boundary */}
              <div style={{
                border: '1.5px solid rgba(56,189,248,0.2)',
                borderRadius: 16,
                padding: 14,
                background: 'rgba(7,27,42,0.5)',
                boxShadow: '0 0 60px rgba(56,189,248,0.04) inset',
                width: '100%', maxWidth: 580,
              }}>
                <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(10,1fr)' }}>
                  {heatGrid.map((row, ri) =>
                    row.map((val, ci) => {
                      const isSelected = selected?.ri === ri && selected?.ci === ci
                      return (
                        <motion.div
                          key={`${ri}-${ci}`}
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (ri * 10 + ci) * 0.0018, duration: 0.22 }}
                          onHoverStart={() => setHovered({ ri, ci, val })}
                          onHoverEnd={() => setHovered(null)}
                          onClick={() => setSelected(prev =>
                            prev?.ri === ri && prev?.ci === ci ? null : { ri, ci, val }
                          )}
                          whileHover={{ scale: 1.15, zIndex: 10 }}
                          className="rounded cursor-pointer"
                          style={{
                            aspectRatio: '1',
                            background: cellMeta[val].bg,
                            border: isSelected
                              ? `2px solid ${cellMeta[val].text}`
                              : `1px solid ${cellMeta[val].border}`,
                            boxShadow: val === 2 ? '0 0 8px rgba(239,68,68,0.35)' :
                                       val === 1 ? '0 0 5px rgba(245,158,11,0.25)' :
                                       isSelected ? `0 0 8px ${cellMeta[val].text}55` : 'none',
                            transition: 'border 0.15s ease',
                          }}
                        />
                      )
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Compass */}
            <div className="absolute top-4 right-4 text-[11px] font-semibold px-2 py-1 rounded-md pointer-events-none"
              style={{ background: 'rgba(7,27,42,0.8)', border: '1px solid rgba(56,189,248,0.15)', color: '#38BDF8' }}>
              N ↑
            </div>

            {/* Hover tooltip */}
            <AnimatePresence>
              {hovered && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="absolute bottom-4 left-4 px-3 py-2 rounded-xl text-xs pointer-events-none"
                  style={{ background: 'rgba(7,27,42,0.95)', border: '1px solid rgba(56,189,248,0.2)' }}>
                  <span className="font-mono" style={{ color: '#38BDF8' }}>[{hovered.ri},{hovered.ci}]</span>
                  <span className="mx-2" style={{ color: '#1e3a52' }}>·</span>
                  <span className="font-semibold" style={{ color: cellMeta[hovered.val].text }}>
                    {cellMeta[hovered.val].label}
                  </span>
                  <span className="ml-2" style={{ color: '#475569' }}>Click to select</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pan hint */}
            <div className="absolute bottom-4 right-4 text-[10px] pointer-events-none" style={{ color: '#1e3a52' }}>
              Drag to pan · Scroll to zoom
            </div>
          </div>

          {/* Scale bar */}
          <div className="flex items-center gap-3 px-5 py-3">
            <span className="text-[11px] tabular-nums" style={{ color: '#334155' }}>0 m</span>
            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(56,189,248,0.08)' }}>
              <div className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg,#22C55E 0%,#F59E0B 50%,#EF4444 100%)' }} />
            </div>
            <span className="text-[11px] tabular-nums" style={{ color: '#334155' }}>500 m</span>
          </div>
        </GlassCard>

        {/* ── Right panel: Selected Weed Details ── */}
        <div className="flex flex-col gap-3">
          <GlassCard delay={0.1} className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)' }}>
                <Crosshair className="w-3.5 h-3.5" style={{ color: '#38BDF8' }} />
              </div>
              <p className="card-title">Selected Weed</p>
            </div>

            {sel && selected ? (
              <AnimatePresence mode="wait">
                <motion.div key={`${selected.ri}-${selected.ci}`}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} className="space-y-3">
                  {/* Status badge */}
                  <div className="px-3 py-2 rounded-xl text-center"
                    style={{ background: `${sel.text}14`, border: `1px solid ${sel.text}28` }}>
                    <p className="font-bold text-sm" style={{ color: sel.text }}>{sel.label}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#475569' }}>Infestation Level</p>
                  </div>

                  {[
                    { label: 'Weed ID',         value: `WD-${String(selected.ri * 10 + selected.ci).padStart(3,'0')}` },
                    { label: 'Coordinates',      value: `(${selected.ri}, ${selected.ci})` },
                    { label: 'Confidence',       value: `${(sel.conf * 100).toFixed(0)}%` },
                    { label: 'Bounding Box',     value: bbSizeMap[selected.val] || 'N/A' },
                    { label: 'Weed Count',       value: weedCountMap[selected.val] },
                    { label: 'Detection Time',   value: sel.time },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between items-center py-2"
                      style={{ borderBottom: '1px solid rgba(56,189,248,0.07)' }}>
                      <span className="text-xs" style={{ color: '#475569' }}>{row.label}</span>
                      <span className="text-xs font-semibold" style={{ color: '#F8FAFC' }}>{row.value}</span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 py-8 text-center">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                  style={{ background: 'rgba(56,189,248,0.07)', border: '1.5px dashed rgba(56,189,248,0.18)' }}>
                  <Info className="w-5 h-5" style={{ color: '#1e3a52' }} />
                </div>
                <p className="text-sm font-medium" style={{ color: '#334155' }}>No cell selected</p>
                <p className="text-xs mt-1" style={{ color: '#1e3a52' }}>Click a cell on the<br/>heatmap to inspect</p>
              </div>
            )}
          </GlassCard>

          {/* Mini coordinate display */}
          <GlassCard delay={0.16}>
            <p className="section-title mb-3">Coordinate Display</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Row (Y)', value: selected ? selected.ri : '—' },
                { label: 'Col (X)', value: selected ? selected.ci : '—' },
              ].map(c => (
                <div key={c.label} className="rounded-xl p-3 text-center"
                  style={{ background: 'rgba(19,47,69,0.6)', border: '1px solid rgba(56,189,248,0.1)' }}>
                  <p className="font-bold text-lg tabular-nums" style={{ color: '#38BDF8' }}>{c.value}</p>
                  <p className="section-title mt-0.5">{c.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
