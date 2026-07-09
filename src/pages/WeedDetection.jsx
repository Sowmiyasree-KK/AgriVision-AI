import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ScanSearch, Upload, Zap, Download, Clock, Target,
  Hash, X, CheckCircle, FileText, AlertCircle
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const demoCoords = [
  { id: 1, x: 124, y: 89,  w: 52, h: 48, conf: 0.97 },
  { id: 2, x: 280, y: 145, w: 38, h: 44, conf: 0.92 },
  { id: 3, x: 195, y: 220, w: 46, h: 40, conf: 0.89 },
  { id: 4, x: 350, y: 95,  w: 34, h: 36, conf: 0.95 },
  { id: 5, x: 420, y: 200, w: 42, h: 50, conf: 0.88 },
]

const avgConf = (demoCoords.reduce((s, c) => s + c.conf, 0) / demoCoords.length * 100).toFixed(1)

export default function WeedDetection() {
  const [image, setImage]       = useState(null)
  const [detected, setDetected] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [progress, setProgress] = useState(0)
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(URL.createObjectURL(file))
    setDetected(false)
  }

  const runDetection = () => {
    if (!image) return
    setLoading(true); setProgress(0)
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(iv); setLoading(false); setDetected(true); return 100 }
        return p + 5
      })
    }, 55)
  }

  const exportCSV = () => {
    const rows = ['ID,X_Center,Y_Center,Width,Height,Confidence',
      ...demoCoords.map(c => `${c.id},${c.x},${c.y},${c.w},${c.h},${c.conf}`)
    ].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([rows], { type: 'text/csv' }))
    a.download = 'weed_coordinates.csv'; a.click()
  }

  const generateCoords = () => {
    const txt = demoCoords.map(c =>
      `Weed #${c.id}: center=(${c.x},${c.y}), size=${c.w}x${c.h}, conf=${(c.conf*100).toFixed(1)}%`
    ).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }))
    a.download = 'weed_coordinates.txt'; a.click()
  }

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Weed Detection"
        subtitle="YOLOv8 + SE Module — real-time weed identification"
        icon={ScanSearch}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Upload Panel */}
        <GlassCard>
          <p className="text-white font-semibold text-sm mb-3">Image Input</p>

          {/* Drop Zone */}
          <motion.div
            whileHover={{ borderColor: 'rgba(16,185,129,0.5)' }}
            onClick={() => fileRef.current.click()}
            className="border border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors mb-3"
            style={{
              borderColor: 'rgba(16,185,129,0.2)',
              background: 'rgba(16,185,129,0.03)',
              minHeight: 180,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {image ? (
              <div className="relative w-full">
                <img src={image} alt="field" className="rounded-lg w-full object-cover max-h-44" />
                <button
                  onClick={e => { e.stopPropagation(); setImage(null); setDetected(false) }}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500/80 flex items-center justify-center backdrop-blur-sm"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ) : (
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-3"
                  style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
                  <Upload className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-emerald-400 font-medium text-sm">Drop wheat field image here</p>
                <p className="text-emerald-800 text-xs mt-1">PNG, JPG, WEBP · Max 20 MB</p>
              </div>
            )}
          </motion.div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

          {/* Detect Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={runDetection}
            disabled={!image || loading}
            className="w-full py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Zap className="w-4 h-4" />
            {loading ? 'Analyzing field...' : 'Run AI Detection'}
          </motion.button>

          {/* Progress */}
          <AnimatePresence>
            {loading && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }} className="mt-3 overflow-hidden">
                <div className="flex justify-between text-[11px] text-emerald-700 mb-1.5">
                  <span>YOLOv8 + SE inference...</span>
                  <span className="tabular-nums">{progress}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(16,185,129,0.1)' }}>
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg,#10b981,#34d399)' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Stats */}
          <AnimatePresence>
            {detected && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} className="mt-4 space-y-3">
                {/* Status badge */}
                <div className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="text-emerald-300 text-xs font-semibold">Detection Complete</p>
                    <p className="text-emerald-700 text-[10px]">YOLOv8 model inference successful</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Hash,        label: 'Weeds',    value: demoCoords.length },
                    { icon: Target,      label: 'Avg Conf', value: `${avgConf}%` },
                    { icon: Clock,       label: 'Time',     value: '1.3s' },
                    { icon: AlertCircle, label: 'Status',   value: 'Ready' },
                  ].map(s => (
                    <div key={s.label} className="rounded-xl p-2.5 text-center"
                      style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.1)' }}>
                      <s.icon className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
                      <p className="text-white font-bold text-xs">{s.value}</p>
                      <p className="text-emerald-700 text-[9px]">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <motion.button whileTap={{ scale: 0.96 }} onClick={exportCSV}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs btn-primary">
                    <Download className="w-3.5 h-3.5" /> Export CSV
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.96 }} onClick={generateCoords}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs btn-ghost">
                    <FileText className="w-3.5 h-3.5" /> Generate Coords
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>

        {/* Detection Result */}
        <GlassCard>
          <p className="text-white font-semibold text-sm mb-3">Detection Output</p>
          {detected && image ? (
            <div className="relative rounded-xl overflow-hidden">
              <img src={image} alt="detected" className="w-full object-cover rounded-xl" />
              <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                {demoCoords.map(c => (
                  <g key={c.id}>
                    <rect
                      x={`${(c.x / 500) * 100}%`} y={`${(c.y / 400) * 100}%`}
                      width={`${(c.w / 500) * 100}%`} height={`${(c.h / 400) * 100}%`}
                      fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.5" rx="2"
                    />
                    <rect
                      x={`${(c.x / 500) * 100}%`}
                      y={`${((c.y - 14) / 400) * 100}%`}
                      width="36" height="14"
                      fill="rgba(16,185,129,0.85)" rx="3"
                    />
                    <text
                      x={`calc(${(c.x / 500) * 100}% + 4px)`}
                      y={`calc(${((c.y - 4) / 400) * 100}%)`}
                      fill="black" fontSize="9" fontWeight="700"
                    >
                      {(c.conf * 100).toFixed(0)}%
                    </text>
                  </g>
                ))}
              </svg>
              {/* overlay badge */}
              <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-black"
                style={{ background: 'rgba(16,185,129,0.9)' }}>
                {demoCoords.length} weeds detected
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl"
              style={{
                height: 260,
                background: 'rgba(16,185,129,0.03)',
                border: '1px dashed rgba(16,185,129,0.12)',
              }}>
              <ScanSearch className="w-10 h-10 text-emerald-900 mb-3" />
              <p className="text-emerald-800 text-sm font-medium">No detection yet</p>
              <p className="text-emerald-900 text-xs mt-1">Upload an image and run detection</p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Coordinates Table */}
      <AnimatePresence>
        {detected && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <p className="text-white font-semibold text-sm">Weed Coordinate Map</p>
                <div className="flex gap-2">
                  <motion.button whileTap={{ scale: 0.96 }} onClick={exportCSV}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs btn-primary">
                    <Download className="w-3.5 h-3.5" /> Export CSV
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.96 }} onClick={generateCoords}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs btn-ghost">
                    <FileText className="w-3.5 h-3.5" /> Generate Coords
                  </motion.button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.1)' }}>
                      {['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence', 'Status'].map(h => (
                        <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {demoCoords.map((c, i) => (
                      <motion.tr
                        key={c.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="transition-colors"
                        style={{ borderBottom: '1px solid rgba(16,185,129,0.06)' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td className="py-2.5 px-3 text-emerald-400 font-mono font-medium">#{c.id}</td>
                        <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.x}</td>
                        <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.y}</td>
                        <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.w}</td>
                        <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.h}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            c.conf >= 0.95 ? 'badge-success' : c.conf >= 0.9 ? 'badge-info' : 'badge-warning'
                          }`}>
                            {(c.conf * 100).toFixed(1)}%
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="badge-success px-2 py-0.5 rounded-full text-[10px] font-medium">Detected</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
