import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText, Download, CheckCircle, Leaf, BarChart2,
  Target, Clock, Sprout, Hash, AlertCircle
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'
import jsPDF from 'jspdf'

const ts = new Date().toLocaleString()

const rd = {
  timestamp:    ts,
  fieldArea:    '248 acres',
  weedsDetected: 1247,
  accuracy:     '97.3%',
  sprayEff:     '94.1%',
  healthyCrop:  '78%',
  processingTime: '1.3s',
  coords: [
    { id: 1, x: 124, y: 89,  w: 52, h: 48, conf: '97.0%' },
    { id: 2, x: 280, y: 145, w: 38, h: 44, conf: '92.0%' },
    { id: 3, x: 195, y: 220, w: 46, h: 40, conf: '89.0%' },
    { id: 4, x: 350, y: 95,  w: 34, h: 36, conf: '95.0%' },
    { id: 5, x: 420, y: 200, w: 42, h: 50, conf: '88.0%' },
  ],
  recommendation: 'Apply targeted herbicide spraying in Zone A and C. Increase monitoring frequency in south quadrant. Soil pH remains optimal — continue current irrigation schedule.',
}

const scanHistory = [
  { scan: 'Scan #12', date: 'Jul 9, 2026', weeds: 22,  acc: '97.3%', status: 'Clear' },
  { scan: 'Scan #11', date: 'Jul 8, 2026', weeds: 29,  acc: '96.8%', status: 'Clear' },
  { scan: 'Scan #10', date: 'Jul 7, 2026', weeds: 47,  acc: '95.2%', status: 'Alert' },
  { scan: 'Scan #9',  date: 'Jul 6, 2026', weeds: 31,  acc: '97.1%', status: 'Clear' },
  { scan: 'Scan #8',  date: 'Jul 5, 2026', weeds: 55,  acc: '93.4%', status: 'Alert' },
]

const trendData = [
  { day: 'Mon', weeds: 42 }, { day: 'Tue', weeds: 38 },
  { day: 'Wed', weeds: 55 }, { day: 'Thu', weeds: 31 },
  { day: 'Fri', weeds: 47 }, { day: 'Sat', weeds: 29 }, { day: 'Sun', weeds: 22 },
]

const tt = {
  contentStyle: { background: 'rgba(4,14,10,0.95)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, fontSize: 11 },
  itemStyle: { color: '#e2e8f0' },
}

export default function Reports() {
  const [generating, setGenerating] = useState(false)
  const [done, setDone]             = useState(false)

  const generatePDF = () => {
    setGenerating(true)
    setTimeout(() => {
      try {
        const doc = new jsPDF({ unit: 'mm', format: 'a4' })
        const W = 210, M = 16
        let y = M

        // Header
        doc.setFillColor(5, 20, 12)
        doc.rect(0, 0, W, 34, 'F')
        doc.setTextColor(16, 185, 129)
        doc.setFontSize(18); doc.setFont('helvetica', 'bold')
        doc.text('WEEDWISE AI', M, 13)
        doc.setFontSize(8); doc.setFont('helvetica', 'normal')
        doc.setTextColor(150, 210, 180)
        doc.text('AI-Powered Precision Weed Detection & Smart Crop Monitoring', M, 20)
        doc.text(`Report Generated: ${rd.timestamp}`, M, 26)
        doc.setTextColor(80, 160, 120)
        doc.text('CONFIDENTIAL · For Authorized Use Only', W - M, 26, { align: 'right' })
        y = 44

        const sec = (t) => {
          doc.setFillColor(8, 40, 24)
          doc.roundedRect(M, y, W - M * 2, 7, 1, 1, 'F')
          doc.setTextColor(16, 185, 129)
          doc.setFontSize(9); doc.setFont('helvetica', 'bold')
          doc.text(t, M + 3, y + 5)
          y += 12
        }

        const row = (label, val) => {
          doc.setFontSize(8.5); doc.setFont('helvetica', 'normal')
          doc.setTextColor(90)
          doc.text(label, M + 2, y)
          doc.setTextColor(20)
          doc.text(String(val), M + 68, y)
          y += 6
        }

        sec('DETECTION SUMMARY')
        row('Total Field Area',       rd.fieldArea)
        row('Total Weeds Detected',   rd.weedsDetected)
        row('Detection Accuracy',     rd.accuracy)
        row('Processing Time',        rd.processingTime)
        row('Spray Efficiency',       rd.sprayEff)
        row('Healthy Crop %',         rd.healthyCrop)
        y += 4

        sec('WEED COORDINATES')
        const cols = ['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence']
        const cx   = [M, M+16, M+34, M+52, M+70, M+90]
        doc.setFontSize(8); doc.setFont('helvetica', 'bold'); doc.setTextColor(80)
        cols.forEach((h, i) => doc.text(h, cx[i], y)); y += 5
        rd.coords.forEach(c => {
          doc.setFont('helvetica', 'normal'); doc.setTextColor(30)
          const vals = [`#${c.id}`, c.x, c.y, c.w, c.h, c.conf]
          vals.forEach((v, i) => doc.text(String(v), cx[i], y)); y += 5
        }); y += 4

        sec('AI RECOMMENDATION')
        doc.setFontSize(8.5); doc.setFont('helvetica', 'normal'); doc.setTextColor(40)
        const lines = doc.splitTextToSize(rd.recommendation, W - M * 2 - 4)
        doc.text(lines, M + 2, y); y += lines.length * 5 + 8

        sec('TECHNOLOGY STACK')
        ['YOLOv8', 'SE Module', 'OpenCV', 'Python', 'React + Tailwind CSS', 'Drone Integration (Future)']
          .forEach(t => { row('·', t); y -= 1 })

        // Footer
        doc.setFillColor(5, 20, 12)
        doc.rect(0, 282, W, 15, 'F')
        doc.setFontSize(7); doc.setTextColor(80, 160, 120)
        doc.text('WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture', W / 2, 289, { align: 'center' })

        doc.save('WeedWise_AI_Report.pdf')
        setDone(true)
        setTimeout(() => setDone(false), 3000)
      } catch (e) { console.error(e) }
      setGenerating(false)
    }, 900)
  }

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Reports"
        subtitle="AI analysis summary with downloadable PDF"
        icon={FileText}
        actions={
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={generatePDF}
            disabled={generating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm btn-primary disabled:opacity-50"
          >
            {done
              ? <><CheckCircle className="w-4 h-4" /> Downloaded!</>
              : generating
                ? <><span className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Generating...</>
                : <><Download className="w-4 h-4" /> Download PDF</>
            }
          </motion.button>
        }
      />

      {/* Report header banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden px-6 py-5"
        style={{
          background: 'linear-gradient(120deg, #071f15 0%, #0a3324 40%, #050d0a 100%)',
          border: '1px solid rgba(16,185,129,0.14)',
        }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', boxShadow: '0 0 16px rgba(16,185,129,0.2)' }}>
            <Leaf className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white glow-text">WEEDWISE AI</h2>
            <p className="text-emerald-600 text-xs mt-0.5">AI-Powered Precision Weed Detection & Smart Crop Monitoring</p>
            <p className="text-emerald-800 text-[10px] mt-0.5">Report generated: {rd.timestamp}</p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div className="dot-pulse" />
            <span className="text-emerald-400 text-xs font-medium">Live Data</span>
          </div>
        </div>
      </motion.div>

      {/* Stat row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { icon: Hash,        label: 'Weeds',     value: rd.weedsDetected, color: '#f59e0b' },
          { icon: Target,      label: 'Accuracy',  value: rd.accuracy,      color: '#6366f1' },
          { icon: Clock,       label: 'Proc. Time',value: rd.processingTime,color: '#0ea5e9' },
          { icon: Sprout,      label: 'Healthy',   value: rd.healthyCrop,   color: '#22c55e' },
          { icon: BarChart2,   label: 'Spray Eff', value: rd.sprayEff,      color: '#10b981' },
          { icon: AlertCircle, label: 'Field Area', value: rd.fieldArea,    color: '#a78bfa' },
        ].map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-3 card-hover relative overflow-hidden"
          >
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full opacity-10 blur-xl pointer-events-none"
              style={{ background: s.color }} />
            <div className="w-7 h-7 rounded-lg mb-2 flex items-center justify-center"
              style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
              <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
            </div>
            <p className="section-title mb-1">{s.label}</p>
            <p className="text-white font-bold text-sm tabular-nums">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard delay={0.1}>
          <p className="text-white font-semibold text-sm mb-4">Weekly Detection Trend</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={trendData} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="rG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" />
              <XAxis dataKey="day" tick={{ fill: '#4b7a5f', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4b7a5f', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} />
              <Area type="monotone" dataKey="weeds" name="Weeds" stroke="#10b981" fill="url(#rG)" strokeWidth={2}
                dot={{ fill: '#10b981', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.12}>
          <p className="text-white font-semibold text-sm mb-4">Detection Summary</p>
          <div className="space-y-2.5">
            {[
              ['Field Area',       rd.fieldArea,        '#10b981'],
              ['Weeds Detected',   rd.weedsDetected,    '#f59e0b'],
              ['Detection Acc.',   rd.accuracy,         '#6366f1'],
              ['Processing Time',  rd.processingTime,   '#0ea5e9'],
              ['Spray Efficiency', rd.sprayEff,         '#10b981'],
              ['Healthy Crop',     rd.healthyCrop,      '#22c55e'],
            ].map(([k, v, c]) => (
              <div key={k} className="flex justify-between items-center py-1.5"
                style={{ borderBottom: '1px solid rgba(16,185,129,0.07)' }}>
                <span className="text-emerald-700 text-xs">{k}</span>
                <span className="font-semibold text-xs" style={{ color: c }}>{v}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Coordinates */}
      <GlassCard delay={0.15}>
        <p className="text-white font-semibold text-sm mb-4">Weed Coordinates</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.1)' }}>
                {['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence'].map(h => (
                  <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rd.coords.map((c, i) => (
                <motion.tr key={c.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.04 }}
                  style={{ borderBottom: '1px solid rgba(16,185,129,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="py-2.5 px-3 text-emerald-400 font-mono">#{c.id}</td>
                  <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.x}</td>
                  <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.y}</td>
                  <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.w}</td>
                  <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{c.h}</td>
                  <td className="py-2.5 px-3">
                    <span className="badge-success px-2 py-0.5 rounded-full text-[10px] font-medium">{c.conf}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Recent Scans Table */}
      <GlassCard delay={0.2}>
        <p className="text-white font-semibold text-sm mb-4">Recent Scan History</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.1)' }}>
                {['Scan', 'Date', 'Weeds', 'Accuracy', 'Status'].map(h => (
                  <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scanHistory.map((s, i) => (
                <motion.tr key={s.scan}
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  style={{ borderBottom: '1px solid rgba(16,185,129,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="py-2.5 px-3 text-emerald-400 font-medium">{s.scan}</td>
                  <td className="py-2.5 px-3 text-emerald-600">{s.date}</td>
                  <td className="py-2.5 px-3 text-emerald-200 tabular-nums">{s.weeds}</td>
                  <td className="py-2.5 px-3 text-emerald-300 tabular-nums">{s.acc}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      s.status === 'Clear' ? 'badge-success' : 'badge-warning'
                    }`}>{s.status}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* AI Recommendation */}
      <GlassCard delay={0.25}>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'rgba(163,91,251,0.12)', border: '1px solid rgba(163,91,251,0.2)' }}>
            <AlertCircle className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm mb-1.5">AI Recommendation</p>
            <p className="text-emerald-400 text-xs leading-relaxed">{rd.recommendation}</p>
          </div>
        </div>
      </GlassCard>

      {/* Tech Stack */}
      <GlassCard delay={0.3}>
        <p className="text-white font-semibold text-sm mb-3">Technology Stack</p>
        <div className="flex flex-wrap gap-2">
          {[
            'YOLOv8', 'SE Module', 'OpenCV', 'Python', 'React 19',
            'Tailwind CSS', 'Framer Motion', 'Recharts', 'jsPDF',
            'Streamlit (Demo)', 'Drone Integration (Planned)'
          ].map(t => (
            <span key={t}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-emerald-400"
              style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.15)' }}>
              {t}
            </span>
          ))}
        </div>
      </GlassCard>

      <p className="text-center text-emerald-900 text-[11px] pb-3">
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </p>
    </div>
  )
}
