import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText, Download, CheckCircle, Wheat, BarChart2,
  Target, Clock, Sprout, Hash, AlertCircle
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'
import jsPDF from 'jspdf'

const ts = new Date().toLocaleString()

const rd = {
  timestamp: ts,
  fieldArea: '248 acres',
  weedsDetected: 1247,
  accuracy: '97.3%',
  sprayEff: '94.1%',
  healthyCrop: '78%',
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
  { scan: 'Scan #12', date: 'Jul 9, 2026',  weeds: 22, acc: '97.3%', status: 'Clear' },
  { scan: 'Scan #11', date: 'Jul 8, 2026',  weeds: 29, acc: '96.8%', status: 'Clear' },
  { scan: 'Scan #10', date: 'Jul 7, 2026',  weeds: 47, acc: '95.2%', status: 'Alert' },
  { scan: 'Scan #9',  date: 'Jul 6, 2026',  weeds: 31, acc: '97.1%', status: 'Clear' },
  { scan: 'Scan #8',  date: 'Jul 5, 2026',  weeds: 55, acc: '93.4%', status: 'Alert' },
]

const trendData = [
  { day: 'Mon', weeds: 42 }, { day: 'Tue', weeds: 38 }, { day: 'Wed', weeds: 55 },
  { day: 'Thu', weeds: 31 }, { day: 'Fri', weeds: 47 }, { day: 'Sat', weeds: 29 }, { day: 'Sun', weeds: 22 },
]

const tt = {
  contentStyle: { background: 'rgba(7,27,42,0.97)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 10, fontSize: 11 },
  itemStyle: { color: '#CBD5E1' },
}

export default function Reports() {
  const [generating, setGenerating] = useState(false)
  const [done, setDone]             = useState(false)

  const generatePDF = () => {
    setGenerating(true)
    setTimeout(() => {
      try {
        const doc = new jsPDF({ unit: 'mm', format: 'a4' })
        const W = 210, M = 16; let y = M

        doc.setFillColor(7, 27, 42)
        doc.rect(0, 0, W, 34, 'F')
        doc.setTextColor(34, 197, 94)
        doc.setFontSize(18); doc.setFont('helvetica', 'bold')
        doc.text('WEEDWISE AI', M, 13)
        doc.setFontSize(8); doc.setFont('helvetica', 'normal')
        doc.setTextColor(148, 163, 184)
        doc.text('AI-Powered Precision Weed Detection & Smart Crop Monitoring', M, 20)
        doc.text(`Report Generated: ${rd.timestamp}`, M, 26)
        doc.setTextColor(56, 189, 248)
        doc.text('CONFIDENTIAL · For Authorized Use Only', W - M, 26, { align: 'right' })
        y = 44

        const sec = (t) => {
          doc.setFillColor(14, 36, 51)
          doc.roundedRect(M, y, W - M * 2, 7, 1, 1, 'F')
          doc.setTextColor(56, 189, 248)
          doc.setFontSize(9); doc.setFont('helvetica', 'bold')
          doc.text(t, M + 3, y + 5); y += 12
        }
        const row = (label, val) => {
          doc.setFontSize(8.5); doc.setFont('helvetica', 'normal')
          doc.setTextColor(90); doc.text(label, M + 2, y)
          doc.setTextColor(20); doc.text(String(val), M + 68, y); y += 6
        }

        sec('DETECTION SUMMARY')
        row('Total Field Area', rd.fieldArea)
        row('Total Weeds Detected', rd.weedsDetected)
        row('Detection Accuracy', rd.accuracy)
        row('Processing Time', rd.processingTime)
        row('Spray Efficiency', rd.sprayEff)
        row('Healthy Crop %', rd.healthyCrop)
        y += 4

        sec('WEED COORDINATES')
        const cols = ['ID','X Center','Y Center','Width','Height','Confidence']
        const cx   = [M, M+16, M+34, M+52, M+70, M+90]
        doc.setFontSize(8); doc.setFont('helvetica','bold'); doc.setTextColor(80)
        cols.forEach((h, i) => doc.text(h, cx[i], y)); y += 5
        rd.coords.forEach(c => {
          doc.setFont('helvetica','normal'); doc.setTextColor(30)
          [c.id, c.x, c.y, c.w, c.h, c.conf].forEach((v, i) => doc.text(String(v), cx[i], y)); y += 5
        }); y += 4

        sec('AI RECOMMENDATION')
        doc.setFontSize(8.5); doc.setFont('helvetica','normal'); doc.setTextColor(40)
        const lines = doc.splitTextToSize(rd.recommendation, W - M * 2 - 4)
        doc.text(lines, M + 2, y); y += lines.length * 5 + 8

        sec('TECHNOLOGY STACK')
        ['YOLOv8','SE Module','OpenCV','Python','React + Tailwind CSS','Drone Integration (Future)']
          .forEach(t => { row('·', t); y -= 1 })

        doc.setFillColor(7, 27, 42)
        doc.rect(0, 282, W, 15, 'F')
        doc.setFontSize(7); doc.setTextColor(56, 189, 248)
        doc.text('WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture', W / 2, 289, { align: 'center' })

        doc.save('WeedWise_AI_Report.pdf')
        setDone(true); setTimeout(() => setDone(false), 3000)
      } catch (e) { console.error(e) }
      setGenerating(false)
    }, 900)
  }

  return (
    <div className="p-5 space-y-4">
      <PageHeader
        title="Reports"
        subtitle="AI analysis summary with downloadable PDF"
        icon={FileText}
        actions={
          <motion.button whileTap={{ scale: 0.95 }} onClick={generatePDF} disabled={generating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm btn-primary disabled:opacity-50">
            {done ? <><CheckCircle className="w-4 h-4" /> Downloaded!</>
              : generating ? <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating...</>
              : <><Download className="w-4 h-4" /> Download PDF</>}
          </motion.button>
        }
      />

      {/* Banner */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden px-6 py-5"
        style={{
          borderRadius: 18,
          background: 'linear-gradient(120deg, #0a2540 0%, #0e2d4a 45%, #071B2A 100%)',
          border: '1px solid rgba(56,189,248,0.16)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        }}>
        <div className="absolute top-0 left-1/3 w-64 h-32 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(56,189,248,0.06)', transform: 'translateY(-50%)' }} />
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', boxShadow: '0 0 16px rgba(34,197,94,0.2)' }}>
            <Wheat className="w-6 h-6" style={{ color: '#22C55E' }} />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight" style={{ color: '#F8FAFC', letterSpacing: '-0.02em' }}>WEEDWISE AI</h2>
            <p className="text-xs mt-0.5" style={{ color: '#38BDF8' }}>AI-Powered Precision Weed Detection & Smart Crop Monitoring</p>
            <p className="text-[10px] mt-0.5" style={{ color: '#334155' }}>Report generated: {rd.timestamp}</p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.22)' }}>
            <div className="dot-pulse" style={{ width: 6, height: 6 }} />
            <span className="text-xs font-semibold" style={{ color: '#22C55E' }}>Live Data</span>
          </div>
        </div>
      </motion.div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { icon: Hash,        label: 'Weeds',      value: rd.weedsDetected,  color: '#F59E0B' },
          { icon: Target,      label: 'Accuracy',   value: rd.accuracy,       color: '#A78BFA' },
          { icon: Clock,       label: 'Proc. Time', value: rd.processingTime, color: '#38BDF8' },
          { icon: Sprout,      label: 'Healthy',    value: rd.healthyCrop,    color: '#22C55E' },
          { icon: BarChart2,   label: 'Spray Eff',  value: rd.sprayEff,       color: '#22C55E' },
          { icon: AlertCircle, label: 'Field Area',  value: rd.fieldArea,      color: '#A78BFA' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass card-hover relative overflow-hidden p-3"
            style={{ borderRadius: 14 }}>
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full blur-xl opacity-[0.12] pointer-events-none"
              style={{ background: s.color }} />
            <div className="w-7 h-7 rounded-xl mb-2 flex items-center justify-center"
              style={{ background: `${s.color}14`, border: `1px solid ${s.color}24` }}>
              <s.icon style={{ width: 14, height: 14, color: s.color }} />
            </div>
            <p className="section-title mb-1">{s.label}</p>
            <p className="font-bold text-sm tabular-nums" style={{ color: '#F8FAFC' }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard delay={0.1}>
          <p className="card-title mb-4">Weekly Detection Trend</p>
          <ResponsiveContainer width="100%" height={155}>
            <AreaChart data={trendData} margin={{ top: 2, right: 4, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="rG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} />
              <Area type="monotone" dataKey="weeds" name="Weeds" stroke="#38BDF8" fill="url(#rG)" strokeWidth={2}
                dot={{ fill: '#38BDF8', r: 3, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.12}>
          <p className="card-title mb-4">Detection Summary</p>
          <div className="space-y-2.5">
            {[
              ['Field Area',       rd.fieldArea,        '#22C55E'],
              ['Weeds Detected',   rd.weedsDetected,    '#F59E0B'],
              ['Detection Acc.',   rd.accuracy,         '#A78BFA'],
              ['Processing Time',  rd.processingTime,   '#38BDF8'],
              ['Spray Efficiency', rd.sprayEff,         '#22C55E'],
              ['Healthy Crop',     rd.healthyCrop,      '#22C55E'],
            ].map(([k, v, c]) => (
              <div key={k} className="flex justify-between items-center py-1.5"
                style={{ borderBottom: '1px solid rgba(56,189,248,0.07)' }}>
                <span className="text-xs" style={{ color: '#475569' }}>{k}</span>
                <span className="font-semibold text-xs tabular-nums" style={{ color: c }}>{v}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Coordinates */}
      <GlassCard delay={0.15}>
        <p className="card-title mb-4">Weed Coordinates</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
                {['ID','X Center','Y Center','Width','Height','Confidence'].map(h => (
                  <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rd.coords.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.04 }}
                  className="tr-hover" style={{ borderBottom: '1px solid rgba(56,189,248,0.06)' }}>
                  <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: '#38BDF8' }}>#{c.id}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.x}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.y}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.w}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{c.h}</td>
                  <td className="py-2.5 px-3">
                    <span className="badge-success px-2 py-0.5 rounded-full text-[10px] font-semibold">{c.conf}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Scan history */}
      <GlassCard delay={0.2}>
        <p className="card-title mb-4">Recent Scan History</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
                {['Scan','Date','Weeds','Accuracy','Status'].map(h => (
                  <th key={h} className="py-2.5 px-3 text-left section-title">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scanHistory.map((s, i) => (
                <motion.tr key={s.scan} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="tr-hover" style={{ borderBottom: '1px solid rgba(56,189,248,0.06)' }}>
                  <td className="py-2.5 px-3 font-semibold" style={{ color: '#38BDF8' }}>{s.scan}</td>
                  <td className="py-2.5 px-3" style={{ color: '#64748b' }}>{s.date}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#CBD5E1' }}>{s.weeds}</td>
                  <td className="py-2.5 px-3 tabular-nums" style={{ color: '#94A3B8' }}>{s.acc}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${s.status === 'Clear' ? 'badge-success' : 'badge-warning'}`}>
                      {s.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Recommendation */}
      <GlassCard delay={0.25}>
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.22)' }}>
            <AlertCircle className="w-4.5 h-4.5" style={{ width: 18, height: 18, color: '#A78BFA' }} />
          </div>
          <div>
            <p className="card-title mb-1.5">AI Recommendation</p>
            <p className="text-xs leading-relaxed" style={{ color: '#94A3B8' }}>{rd.recommendation}</p>
          </div>
        </div>
      </GlassCard>

      {/* Tech stack */}
      <GlassCard delay={0.3}>
        <p className="card-title mb-3">Technology Stack</p>
        <div className="flex flex-wrap gap-2">
          {['YOLOv8','SE Module','OpenCV','Python','React 19','Tailwind CSS','Framer Motion','Recharts','jsPDF','Streamlit (Demo)','Drone Integration (Planned)'].map(t => (
            <span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
              style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.14)', color: '#38BDF8' }}>
              {t}
            </span>
          ))}
        </div>
      </GlassCard>

      <p className="text-center text-[11px] pb-3" style={{ color: '#0f2a3f' }}>
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </p>
    </div>
  )
}
