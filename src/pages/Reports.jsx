import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, CheckCircle, Leaf } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'
import jsPDF from 'jspdf'

const reportData = {
  timestamp: new Date().toLocaleString(),
  fieldArea: '248 acres',
  weedsDetected: 1247,
  accuracy: '97.3%',
  sprayEff: '94.1%',
  healthyCrop: '78%',
  processingTime: '1.3s',
  coords: [
    { id: 1, x: 124, y: 89, w: 52, h: 48, conf: '97.0%' },
    { id: 2, x: 280, y: 145, w: 38, h: 44, conf: '92.0%' },
    { id: 3, x: 195, y: 220, w: 46, h: 40, conf: '89.0%' },
    { id: 4, x: 350, y: 95, w: 34, h: 36, conf: '95.0%' },
    { id: 5, x: 420, y: 200, w: 42, h: 50, conf: '88.0%' },
  ],
  sensorData: {
    ph: '6.4',
    temp: '28.3°C',
    moisture: '42%',
    humidity: '63%',
  },
  recommendation: 'Apply targeted herbicide spraying in Zone A and C. Increase monitoring frequency in south quadrant. Soil pH remains optimal — continue current irrigation schedule.',
}

export default function Reports() {
  const reportRef = useRef()
  const [generating, setGenerating] = useState(false)
  const [done, setDone] = useState(false)

  const generatePDF = () => {
    setGenerating(true)
    setTimeout(() => {
      try {
        const doc = new jsPDF({ unit: 'mm', format: 'a4' })
        const W = 210, margin = 18
        let y = margin

        // Header bar
        doc.setFillColor(11, 61, 46)
        doc.rect(0, 0, W, 32, 'F')

        doc.setTextColor(16, 185, 129)
        doc.setFontSize(20)
        doc.setFont('helvetica', 'bold')
        doc.text('WEEDWISE AI', margin, 14)

        doc.setFontSize(8)
        doc.setTextColor(180, 220, 200)
        doc.setFont('helvetica', 'normal')
        doc.text('AI-Powered Precision Weed Detection & Smart Crop Monitoring', margin, 21)
        doc.text(`Generated: ${reportData.timestamp}`, margin, 27)

        y = 42

        const section = (title) => {
          doc.setFillColor(11, 61, 46)
          doc.roundedRect(margin, y, W - margin * 2, 8, 1, 1, 'F')
          doc.setTextColor(16, 185, 129)
          doc.setFontSize(10)
          doc.setFont('helvetica', 'bold')
          doc.text(title, margin + 3, y + 5.5)
          y += 13
        }

        const row = (label, value, indent = 0) => {
          doc.setFontSize(9)
          doc.setFont('helvetica', 'normal')
          doc.setTextColor(100)
          doc.text(label, margin + indent, y)
          doc.setTextColor(30)
          doc.text(String(value), margin + 65, y)
          y += 6.5
        }

        // Detection Summary
        section('DETECTION SUMMARY')
        row('Total Field Area', reportData.fieldArea)
        row('Total Weeds Detected', reportData.weedsDetected)
        row('Detection Accuracy', reportData.accuracy)
        row('Processing Time', reportData.processingTime)
        row('Spray Efficiency', reportData.sprayEff)
        row('Healthy Crop %', reportData.healthyCrop)
        y += 4

        // Weed Coordinates
        section('WEED COORDINATES')
        doc.setFontSize(8)
        doc.setTextColor(100)
        const headers = ['ID', 'X Center', 'Y Center', 'Width', 'Height', 'Confidence']
        const colX = [margin, margin+18, margin+38, margin+58, margin+78, margin+98]
        headers.forEach((h, i) => { doc.setFont('helvetica','bold'); doc.text(h, colX[i], y) })
        y += 5
        reportData.coords.forEach(c => {
          doc.setFont('helvetica','normal')
          doc.setTextColor(40)
          const vals = [`#${c.id}`, c.x, c.y, c.w, c.h, c.conf]
          vals.forEach((v, i) => doc.text(String(v), colX[i], y))
          y += 5.5
        })
        y += 4

        // Sensor Analysis
        section('SENSOR ANALYSIS')
        row('Soil pH', reportData.sensorData.ph)
        row('Temperature', reportData.sensorData.temp)
        row('Soil Moisture', reportData.sensorData.moisture)
        row('Humidity', reportData.sensorData.humidity)
        row('Soil Health Status', 'Excellent')
        row('Crop Environment', 'Excellent')
        y += 4

        // Recommendation
        section('AI RECOMMENDATION')
        doc.setFontSize(9)
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(40)
        const lines = doc.splitTextToSize(reportData.recommendation, W - margin * 2 - 4)
        doc.text(lines, margin + 2, y)
        y += lines.length * 5.5 + 8

        // Tech Stack
        section('TECHNOLOGY STACK')
        const techs = ['YOLOv8', 'Squeeze-and-Excitation (SE) Module', 'OpenCV', 'Python', 'React + Tailwind CSS', 'Drone Integration (Future Scope)']
        techs.forEach(t => { row('•', t); y -= 1 })
        y += 6

        // Footer
        doc.setFillColor(11, 61, 46)
        doc.rect(0, 282, W, 15, 'F')
        doc.setFontSize(7)
        doc.setTextColor(100, 180, 140)
        doc.text('WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture', W / 2, 289, { align: 'center' })

        doc.save('WeedWise_AI_Report.pdf')
        setDone(true)
        setTimeout(() => setDone(false), 3000)
      } catch (e) {
        console.error(e)
      }
      setGenerating(false)
    }, 800)
  }

  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="Reports"
        subtitle="Generate comprehensive AI analysis PDF"
        icon={FileText}
        actions={
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={generatePDF}
            disabled={generating}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-black text-sm disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}
          >
            {done ? <CheckCircle className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {generating ? 'Generating...' : done ? 'Downloaded!' : 'Download PDF Report'}
          </motion.button>
        }
      />

      {/* Report Preview */}
      <div ref={reportRef} className="space-y-6">
        {/* Report Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden p-8"
          style={{ background: 'linear-gradient(135deg, #0B3D2E 0%, #064e3b 60%, #0f172a 100%)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center glow-green">
              <Leaf className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white glow-text">WEEDWISE AI</h2>
              <p className="text-emerald-400 text-sm">AI-Powered Precision Weed Detection & Smart Crop Monitoring</p>
              <p className="text-emerald-700 text-xs mt-1">Report generated: {reportData.timestamp}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Detection Summary */}
          <GlassCard delay={0.1}>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              Detection Summary
            </h3>
            <div className="space-y-3">
              {[
                ['Field Area', reportData.fieldArea],
                ['Weeds Detected', reportData.weedsDetected],
                ['Detection Accuracy', reportData.accuracy],
                ['Processing Time', reportData.processingTime],
                ['Spray Efficiency', reportData.sprayEff],
                ['Healthy Crop', reportData.healthyCrop],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-2 border-b border-emerald-900/30">
                  <span className="text-emerald-600 text-sm">{k}</span>
                  <span className="text-white font-semibold text-sm">{v}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Sensor Analysis */}
          <GlassCard delay={0.15}>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
              Sensor Analysis
            </h3>
            <div className="space-y-3">
              {[
                ['Soil pH', reportData.sensorData.ph],
                ['Temperature', reportData.sensorData.temp],
                ['Soil Moisture', reportData.sensorData.moisture],
                ['Humidity', reportData.sensorData.humidity],
                ['Soil Health Status', 'Excellent'],
                ['Crop Environment', 'Excellent'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-2 border-b border-emerald-900/30">
                  <span className="text-emerald-600 text-sm">{k}</span>
                  <span className={`font-semibold text-sm ${v === 'Excellent' ? 'text-emerald-400' : 'text-white'}`}>{v}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Weed Coordinates */}
        <GlassCard delay={0.2}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
            Weed Coordinates
          </h3>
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
                {reportData.coords.map(c => (
                  <tr key={c.id} className="border-b border-emerald-900/20 hover:bg-emerald-900/20">
                    <td className="py-2 px-3 text-emerald-400">#{c.id}</td>
                    <td className="py-2 px-3 text-emerald-200">{c.x}</td>
                    <td className="py-2 px-3 text-emerald-200">{c.y}</td>
                    <td className="py-2 px-3 text-emerald-200">{c.w}</td>
                    <td className="py-2 px-3 text-emerald-200">{c.h}</td>
                    <td className="py-2 px-3"><span className="px-2 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-400">{c.conf}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Recommendation */}
        <GlassCard delay={0.25}>
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 inline-block" />
            AI Recommendation
          </h3>
          <p className="text-emerald-300 text-sm leading-relaxed">{reportData.recommendation}</p>
        </GlassCard>

        {/* Tech Stack */}
        <GlassCard delay={0.3}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            Technology Stack
          </h3>
          <div className="flex flex-wrap gap-3">
            {['YOLOv8', 'SE Module', 'OpenCV', 'Python', 'React', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Streamlit (Demo)', 'Drone Integration (Planned)'].map(t => (
              <span key={t} className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-900/40 text-emerald-400 border border-emerald-800/40">
                {t}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-8 text-center text-emerald-800 text-xs pb-2">
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </div>
    </div>
  )
}
