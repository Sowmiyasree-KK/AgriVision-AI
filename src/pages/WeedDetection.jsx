import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ScanSearch, Upload, Zap, Download, Clock, Target,
  Hash, X, CheckCircle, FileText, AlertCircle, ImageIcon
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
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files?.[0] || e.dataTransfer?.files?.[0]
    if (!file) return
    setImage(URL.createObjectURL(file))
    setDetected(false)
  }
  const onDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e) }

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
      ...demoCoords.map(c => `${c.id},${c.x},${c.y},${c.w},${c.h},${c.conf}`)].join('\n')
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
    <div className="p-5 space-y-4">
      <PageHeader
        title="Weed Detection"
        subtitle="YOLOv8 + SE Module — real-time weed identification"
        icon={ScanSearch}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ── Upload Panel ── */}
        <GlassCard>
          <p className="card-title mb-3">Image Upload</p>

          {/* Drag-and-drop zone */}
          <div
            className="dropzone p-6 text-center mb-3 relative"
            style={{
              minHeight: 190,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderColor: dragOver ? 'rgba(56,189,248,0.55)' : 'rgba(56,189,248,0.22)',
              background: dragOver ? 'rgba(56,189,248,0.06)' : 'rgba(19,47,69,0.5)',
            }}
            onClick={() => !image && fileRef.current.click()}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
          >
            {image ? (
              <div className="relative w-full">
                <img src={image} alt="field" className="rounded-xl w-full object-cover max-h-44" />
                <button
                  onClick={e => { e.stopPropagation(); setImage(null); setDetected(false) }}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(239,68,68,0.85)', backdropFilter: 'blur(4px)' }}>
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ) : (
              <div>
                <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: 'rgba(56,189,248,0.1)', border: '1.5px dashed rgba(56,189,248,0.35)' }}>
                  <Upload className="w-6 h-6" style={{ color: '#38BDF8' }} />
                </div>
                <p className="font-semibold text-sm" style={{ color: '#F8FAFC' }}>
                  {dragOver ? 'Drop to upload' : 'Drag & Drop field image'}
                </p>
                <p className="text-xs mt-1" style={{ color: '#475569' }}>
                  or <span className="underline cursor-pointer" style={{ color: '#38BDF8' }}>browse</span>
                  &nbsp;· PNG, JPG, WEBP · Max 20 MB
                </p>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

          {/* Detect button */}
          <motion.button whileTap={{ scale: 0.97 }} onClick={runDetection}
            disabled={!image || loading}
            className="w-full py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 btn-primary">
            <Zap className="w-4 h-4" />
            {loading ? 'Analyzing field...' : 'Run AI Detection'}
          </motion.button>

          {/* Progress */}
          <AnimatePresence>
            {loading && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }} className="mt-3 overflow-hidden">
                <div className="flex justify-between text-[11px] mb-1.5"
                  style={{ color: '#475569' }}>
                  <span>YOLOv8 + SE Module inference...</span>
                  <span className="tabular-nums" style={{ color: '#38BDF8' }}>{progress}%</span>
                </div>
                <div className="progress-track h-1.5">
                  <div className="progress-fill h-full" style={{ width: `${progress}%` }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result stats */}
          <AnimatePresence>
            {detected && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} className="mt-4 space-y-3">
                {/* Status card */}
                <div className="flex items-center gap-2.5 p-3 rounded-xl"
                  style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(34,197,94,0.15)' }}>
                    <CheckCircle className="w-4 h-4" style={{ color: '#22C55E' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#4ade80' }}>Detection Complete</p>
                    <p className="text-[10px]" style={{ color: '#475569' }}>YOLOv8 model inference successful</p>
                  </div>
                </div>

                {/* 4-metric grid */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Hash,        label: 'Weeds',    value: demoCoords.length, c: '#22C55E' },
                    { icon: Target,      label: 'Avg Conf', value: `${avgConf}%`,      c: '#38BDF8' },
                    { icon: Clock,       label: 'Time',     value: '1.3s',            c: '#F59E0B' },
                    { icon: AlertCircle, label: 'Status',   value: 'Ready',           c: '#A78BFA' },
                  ].map(s => (
                    <div key={s.label} className="rounded-xl p-2.5 text-center"
                      style={{ background: 'rgba(19,47,69,0.8)', border: `1px solid ${s.c}22` }}>
                      <s.icon style={{ width: 13, height: 13, color: s.c, margin: '0 auto 4px' }} />
                      <p className="font-bold text-xs tabular-nums" style={{ color: '#F8FAFC' }}>{s.value}</p>
                      <p className="text-[9px]" style={{ color: '#475569' }}>{s.label}</p>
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

        {/* ── Detection Output ── */}
        <GlassCard>
          <p className="card-title mb-3">Detection Output</p>
          {detected && image ? (
            <div>
              <div className="relative rounded-xl overflow-hidden">
                <img src={image} alt="detected" className="w-full object-cover rounded-xl" />
                <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                  {demoCoords.map(c => (
                    <g key={c.id}>
                      <rect
                        x={`${(c.x / 500) * 100}%`} y={`${(c.y / 400) * 100}%`}
                        width={`${(c.w / 500) * 100}%`} height={`${(c.h / 400) * 100}%`}
                        fill="rgba(34,197,94,0.07)" stroke="#22C55E" strokeWidth="1.5" rx="3"
                      />
                      <rect x={`${(c.x / 500) * 100}%`} y={`${((c.y - 15) / 400) * 100}%`}
                        width="38" height="14" fill="rgba(34,197,94,0.9)" rx="3" />
                      <text x={`calc(${(c.x / 500) * 100}% + 4px)`}
                        y={`calc(${((c.y - 5) / 400) * 100}%)`}
                        fill="#071B2A" fontSize="9" fontWeight="700">
                        {(c.conf * 100).toFixed(0)}%
                      </text>
                    </g>
                  ))}
                </svg>
                <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg text-[11px] font-semibold"
                  style={{ background: 'rgba(34,197,94,0.92)', color: '#071B2A' }}>
                  {demoCoords.length} weeds detected
                </div>
              </div>
              {/* Summary card below image */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: 'Processing Time', value: '1.3s',    c: '#F59E0B' },
                  { label: 'Avg Confidence',  value: `${avgConf}%`, c: '#38BDF8' },
                  { label: 'Total Weeds',     value: demoCoords.length, c: '#22C55E' },
                ].map(s => (
                  <div key={s.label} className="rounded-xl px-3 py-2.5 text-center"
                    style={{ background: 'rgba(19,47,69,0.7)', border: `1px solid ${s.c}20` }}>
                    <p className="font-bold text-sm tabular-nums" style={{ color: s.c }}>{s.value}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#475569' }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl"
              style={{
                height: 280,
                background: 'rgba(19,47,69,0.4)',
                border: '1.5px dashed rgba(56,189,248,0.12)',
                borderRadius: 14,
              }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.12)' }}>
                <ImageIcon className="w-6 h-6" style={{ color: '#1e3a52' }} />
              </div>
              <p className="text-sm font-medium" style={{ color: '#334155' }}>No detection yet</p>
              <p className="text-xs mt-1" style={{ color: '#1e3a52' }}>Upload an image and run detection</p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* ── Coordinates Table ── */}
      <AnimatePresence>
        {detected && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <p className="card-title">Weed Coordinate Map</p>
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
                    <tr style={{ borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
                      {['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence', 'Status'].map(h => (
                        <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {demoCoords.map((c, i) => (
                      <motion.tr key={c.id}
                        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="tr-hover"
                        style={{ borderBottom: '1px solid rgba(56,189,248,0.06)' }}>
                        <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: '#38BDF8' }}>#{c.id}</td>
                        <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.x}</td>
                        <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.y}</td>
                        <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.w}</td>
                        <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.h}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            c.conf >= 0.95 ? 'badge-success' : c.conf >= 0.9 ? 'badge-info' : 'badge-warning'
                          }`}>
                            {(c.conf * 100).toFixed(1)}%
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="badge-success px-2 py-0.5 rounded-full text-[10px] font-semibold">Detected</span>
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
