import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScanSearch, Upload, Zap, Download, Clock, Target, Hash, X } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const demoCoords = [
  { id: 1, x: 124, y: 89, w: 52, h: 48, conf: 0.97 },
  { id: 2, x: 280, y: 145, w: 38, h: 44, conf: 0.92 },
  { id: 3, x: 195, y: 220, w: 46, h: 40, conf: 0.89 },
  { id: 4, x: 350, y: 95, w: 34, h: 36, conf: 0.95 },
  { id: 5, x: 420, y: 200, w: 42, h: 50, conf: 0.88 },
]

export default function WeedDetection() {
  const [image, setImage] = useState(null)
  const [detected, setDetected] = useState(false)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileRef = useRef()
  const canvasRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setImage(url)
    setDetected(false)
  }

  const runDetection = () => {
    if (!image) return
    setLoading(true)
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setLoading(false); setDetected(true); return 100 }
        return p + 4
      })
    }, 60)
  }

  const exportCSV = () => {
    const header = 'ID,X_Center,Y_Center,Width,Height,Confidence\n'
    const rows = demoCoords.map(c => `${c.id},${c.x},${c.y},${c.w},${c.h},${c.conf}`).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob)
    a.download = 'weed_coordinates.csv'; a.click()
  }

  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="Weed Detection"
        subtitle="Upload field image and run AI-powered YOLOv8 detection"
        icon={ScanSearch}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Panel */}
        <GlassCard>
          <h3 className="text-white font-semibold mb-4">Image Input</h3>

          {/* Drop Zone */}
          <motion.div
            whileHover={{ borderColor: 'rgba(16,185,129,0.6)' }}
            onClick={() => fileRef.current.click()}
            className="border-2 border-dashed border-emerald-800 rounded-2xl p-8 text-center cursor-pointer transition-all mb-4"
            style={{ minHeight: 200 }}
          >
            {image ? (
              <div className="relative">
                <img src={image} alt="field" className="rounded-xl w-full object-cover max-h-48" />
                <button
                  onClick={e => { e.stopPropagation(); setImage(null); setDetected(false) }}
                  className="absolute top-2 right-2 bg-red-500/80 rounded-full p-1"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                <p className="text-emerald-400 font-medium">Drop wheat field image here</p>
                <p className="text-emerald-700 text-sm mt-1">PNG, JPG, WEBP supported</p>
              </>
            )}
          </motion.div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

          {/* Detect Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={runDetection}
            disabled={!image || loading}
            className="w-full py-3 rounded-xl font-semibold text-black flex items-center justify-center gap-2 transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}
          >
            <Zap className="w-5 h-5" />
            {loading ? 'Analyzing...' : 'Run AI Detection'}
          </motion.button>

          {/* Progress */}
          <AnimatePresence>
            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
                <div className="flex justify-between text-xs text-emerald-600 mb-1">
                  <span>Processing with YOLOv8 + SE Module</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 bg-emerald-900/40 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #10b981, #34d399)' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stats after detection */}
          <AnimatePresence>
            {detected && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 grid grid-cols-3 gap-3"
              >
                {[
                  { icon: Hash, label: 'Weeds Found', value: demoCoords.length },
                  { icon: Target, label: 'Confidence', value: '94.2%' },
                  { icon: Clock, label: 'Proc. Time', value: '1.3s' },
                ].map(s => (
                  <div key={s.label} className="bg-emerald-900/20 rounded-xl p-3 text-center">
                    <s.icon className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                    <p className="text-white font-bold text-sm">{s.value}</p>
                    <p className="text-emerald-600 text-xs">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>

        {/* Detection Result */}
        <GlassCard>
          <h3 className="text-white font-semibold mb-4">Detection Output</h3>
          {detected && image ? (
            <div className="relative">
              <img src={image} alt="detected" className="rounded-xl w-full object-cover" />
              {/* Simulated bounding boxes */}
              <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                {demoCoords.map(c => {
                  const imgW = 100; const imgH = 100
                  return (
                    <g key={c.id}>
                      <rect
                        x={`${(c.x / 500) * 100}%`} y={`${(c.y / 400) * 100}%`}
                        width={`${(c.w / 500) * 100}%`} height={`${(c.h / 400) * 100}%`}
                        fill="none" stroke="#10b981" strokeWidth="2"
                        rx="2"
                      />
                      <text
                        x={`${(c.x / 500) * 100}%`}
                        y={`${((c.y - 5) / 400) * 100}%`}
                        fill="#10b981" fontSize="10" fontWeight="bold"
                      >
                        {(c.conf * 100).toFixed(0)}%
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-emerald-700">
              <ScanSearch className="w-12 h-12 mb-3 opacity-40" />
              <p className="text-sm">Upload an image and run detection</p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Coordinates Table */}
      <AnimatePresence>
        {detected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Weed Coordinates</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportCSV}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-black"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 0 15px rgba(16,185,129,0.3)' }}
                >
                  <Download className="w-4 h-4" /> Export CSV
                </motion.button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-emerald-600 border-b border-emerald-900/40">
                      {['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence'].map(h => (
                        <th key={h} className="py-2 px-3 text-left font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {demoCoords.map((c, i) => (
                      <motion.tr
                        key={c.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-emerald-900/20 hover:bg-emerald-900/20 transition-colors"
                      >
                        <td className="py-2 px-3 text-emerald-400 font-mono">#{c.id}</td>
                        <td className="py-2 px-3 text-emerald-200">{c.x}</td>
                        <td className="py-2 px-3 text-emerald-200">{c.y}</td>
                        <td className="py-2 px-3 text-emerald-200">{c.w}</td>
                        <td className="py-2 px-3 text-emerald-200">{c.h}</td>
                        <td className="py-2 px-3">
                          <span className="px-2 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-400">
                            {(c.conf * 100).toFixed(1)}%
                          </span>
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
