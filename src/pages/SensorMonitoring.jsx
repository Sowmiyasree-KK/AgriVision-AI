import { motion } from 'framer-motion'
import { Activity, Thermometer, Droplets, Wind, FlaskConical, Sprout, Gauge } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const sensorHistory = Array.from({ length: 12 }, (_, i) => ({
  t: `${8 + i}:00`,
  temp: 24 + Math.sin(i * 0.5) * 4,
  humidity: 55 + Math.cos(i * 0.4) * 10,
  moisture: 38 + Math.sin(i * 0.3) * 8,
  ph: 6.2 + Math.sin(i * 0.6) * 0.4,
}))

const sensors = [
  { icon: FlaskConical, label: 'Soil pH', value: '6.4', unit: 'pH', status: 'Excellent', color: '#10b981', pct: 80 },
  { icon: Thermometer, label: 'Temperature', value: '28.3', unit: '°C', status: 'Excellent', color: '#f59e0b', pct: 72 },
  { icon: Droplets, label: 'Soil Moisture', value: '42', unit: '%', status: 'Moderate', color: '#0ea5e9', pct: 55 },
  { icon: Wind, label: 'Humidity', value: '63', unit: '%', status: 'Excellent', color: '#6366f1', pct: 63 },
  { icon: Sprout, label: 'Nitrogen (N)', value: '38', unit: 'ppm', status: 'Moderate', color: '#22c55e', pct: 48 },
  { icon: Gauge, label: 'Light Intensity', value: '8,400', unit: 'lux', status: 'Excellent', color: '#a78bfa', pct: 84 },
]

function StatusBadge({ status }) {
  const cfg = {
    Excellent: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    Moderate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Needs Attention': 'bg-red-500/20 text-red-400 border-red-500/30',
  }
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full border ${cfg[status] || cfg['Excellent']}`}>
      {status}
    </span>
  )
}

export default function SensorMonitoring() {
  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="Sensor Monitoring"
        subtitle="Real-time field environment data"
        icon={Activity}
      />

      {/* Sensor Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {sensors.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }}
            className="glass rounded-2xl p-5 relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-5"
              style={{ background: `radial-gradient(circle at top right, ${s.color}, transparent)` }}
            />
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}20`, boxShadow: `0 0 12px ${s.color}40` }}
                >
                  <s.icon className="w-5 h-5" style={{ color: s.color }} />
                </div>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-emerald-600 text-xs uppercase tracking-wider mb-1">{s.label}</p>
              <p className="text-2xl font-black text-white">
                {s.value}<span className="text-sm font-normal text-emerald-500 ml-1">{s.unit}</span>
              </p>
              {/* Mini progress bar */}
              <div className="mt-3 h-1 bg-emerald-900/40 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.pct}%` }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.07 }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${s.color}, ${s.color}80)` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <GlassCard delay={0.3}>
          <h3 className="text-white font-semibold mb-4">Temperature & Humidity Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={sensorHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
              <XAxis dataKey="t" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0B3D2E', border: '1px solid #10b981', borderRadius: 12 }} itemStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={2} dot={false} name="Temp °C" />
              <Line type="monotone" dataKey="humidity" stroke="#6366f1" strokeWidth={2} dot={false} name="Humidity %" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.35}>
          <h3 className="text-white font-semibold mb-4">Soil Moisture & pH</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={sensorHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
              <XAxis dataKey="t" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0B3D2E', border: '1px solid #10b981', borderRadius: 12 }} itemStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="moisture" stroke="#0ea5e9" strokeWidth={2} dot={false} name="Moisture %" />
              <Line type="monotone" dataKey="ph" stroke="#10b981" strokeWidth={2} dot={false} name="Soil pH" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Environment Status */}
      <GlassCard delay={0.4}>
        <h3 className="text-white font-semibold mb-4">Overall Environment Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Soil Health Status', value: 'Excellent', desc: 'pH balanced, nutrients optimal', icon: FlaskConical, color: '#10b981' },
            { label: 'Crop Environment', value: 'Excellent', desc: 'Ideal temp/humidity for wheat growth', icon: Sprout, color: '#22c55e' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-900/20 border border-emerald-800/30"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${item.color}20`, boxShadow: `0 0 16px ${item.color}40` }}
              >
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <div className="flex-1">
                <p className="text-emerald-600 text-xs mb-1">{item.label}</p>
                <p className="text-white font-bold">{item.value}</p>
                <p className="text-emerald-700 text-xs mt-0.5">{item.desc}</p>
              </div>
              <StatusBadge status={item.value} />
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
