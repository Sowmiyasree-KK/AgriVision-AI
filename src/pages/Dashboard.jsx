import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import {
  Leaf, Bug, Target, Droplets, Sprout, Cloud, Thermometer,
  Wind, CheckCircle, Clock, AlertTriangle, TrendingUp, Zap
} from 'lucide-react'
import StatCard from '../components/StatCard'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const C = { accent: '#22C55E', blue: '#38BDF8', warn: '#F59E0B', danger: '#EF4444', purple: '#A78BFA', cyan: '#06B6D4', text: '#F8FAFC', muted: '#94A3B8' }

const weeklyData = [
  { day: 'Mon', weeds: 42 }, { day: 'Tue', weeds: 38 }, { day: 'Wed', weeds: 55 },
  { day: 'Thu', weeds: 31 }, { day: 'Fri', weeds: 47 }, { day: 'Sat', weeds: 29 }, { day: 'Sun', weeds: 22 },
]
const pieData = [
  { name: 'Healthy', value: 78, color: '#22C55E' },
  { name: 'Weed Infested', value: 14, color: '#F59E0B' },
  { name: 'Critical', value: 8, color: '#EF4444' },
]
const timeline = [
  { time: '08:45 AM', event: 'AI scan completed — Field A',         type: 'success', icon: CheckCircle },
  { time: '09:12 AM', event: 'High weed density detected — Zone 3', type: 'warning', icon: AlertTriangle },
  { time: '10:30 AM', event: 'Drone spray initiated — Field B',      type: 'info',    icon: Droplets },
  { time: '11:05 AM', event: 'Sensor data updated — All zones',      type: 'success', icon: CheckCircle },
  { time: '01:20 PM', event: 'Report generated successfully',        type: 'success', icon: CheckCircle },
]

const tt = {
  contentStyle: { background: 'rgba(7,27,42,0.97)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 10, fontSize: 12 },
  itemStyle: { color: '#e2e8f0' },
  labelStyle: { color: '#38BDF8' },
}

export default function Dashboard() {
  return (
    <div className="p-5 space-y-5">
      {/* ── Hero banner ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38 }}
        className="relative overflow-hidden px-7 py-6"
        style={{
          borderRadius: 20,
          background: 'linear-gradient(120deg, #0a2540 0%, #0e2d4a 40%, #091e35 80%, #071B2A 100%)',
          border: '1px solid rgba(56,189,248,0.16)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* orbs */}
        <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(56,189,248,0.07)', transform: 'translateY(-60%)' }} />
        <div className="absolute bottom-0 right-1/3 w-56 h-56 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(34,197,94,0.06)', transform: 'translateY(50%)' }} />
        {/* crop line pattern */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, #38BDF8 0, #38BDF8 1px, transparent 0, transparent 28px)',
          }} />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="section-title" style={{ color: '#38BDF8', opacity: 0.9 }}>AI-Powered Precision Agriculture</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full badge-success font-semibold">ACTIVE</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight glow-text-g" style={{ color: '#F8FAFC', letterSpacing: '-0.03em' }}>
              WEEDWISE <span style={{ color: '#22C55E' }}>AI</span>
            </h1>
            <p className="text-sm mt-1.5" style={{ color: '#475569' }}>Smart Weed Detection & Crop Monitoring Dashboard</p>
          </div>
          <div className="hidden md:flex items-center gap-6 flex-shrink-0">
            <div className="text-center">
              <div className="text-2xl font-black tabular-nums" style={{ color: '#22C55E', textShadow: '0 0 20px rgba(34,197,94,0.5)' }}>97.3%</div>
              <div className="section-title mt-1">Accuracy</div>
            </div>
            <div className="w-px h-10" style={{ background: 'rgba(56,189,248,0.15)' }} />
            <div className="text-center">
              <div className="text-2xl font-black tabular-nums" style={{ color: '#F8FAFC' }}>1,247</div>
              <div className="section-title mt-1">Weeds Found</div>
            </div>
            <div className="w-px h-10" style={{ background: 'rgba(56,189,248,0.15)' }} />
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <div className="dot-pulse" />
                <span className="font-bold text-sm" style={{ color: '#22C55E' }}>Online</span>
              </div>
              <div className="section-title">System</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard icon={Leaf}     label="Field Area"       value="248"   unit="ac"  color={C.accent}  trend={2.1}  delay={0.04} />
        <StatCard icon={Bug}      label="Weeds Detected"   value="1,247" unit=""    color={C.warn}    trend={-8.3} delay={0.07} />
        <StatCard icon={Target}   label="Accuracy"         value="97.3"  unit="%"   color={C.purple}  trend={1.2}  delay={0.10} />
        <StatCard icon={Droplets} label="Spray Efficiency" value="94.1"  unit="%"   color={C.blue}    trend={3.4}  delay={0.13} />
        <StatCard icon={Sprout}   label="Healthy Crop"     value="78"    unit="%"   color={C.accent}  trend={5.1}  delay={0.16} />
        <StatCard icon={Zap}      label="Zones Scanned"    value="12"    unit="/14" color="#A78BFA"   trend={0}    delay={0.19} />
      </div>

      {/* ── Chart row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2" delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" style={{ color: '#38BDF8' }} />
              <span className="card-title">Weekly Detection Trend</span>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-lg"
              style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.14)', color: '#64748b' }}>
              Last 7 days
            </span>
          </div>
          <ResponsiveContainer width="100%" height={185}>
            <AreaChart data={weeklyData} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="wG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#38BDF8" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} />
              <Area type="monotone" dataKey="weeds" name="Weeds"
                stroke="#38BDF8" strokeWidth={2.5} fill="url(#wG)"
                dot={{ fill: '#38BDF8', r: 3.5, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#7dd3fc', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.14}>
          <div className="flex items-center gap-2 mb-4">
            <Sprout className="w-4 h-4" style={{ color: '#22C55E' }} />
            <span className="card-title">Field Health</span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={38} outerRadius={60}
                paddingAngle={4} dataKey="value" strokeWidth={0}>
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip {...tt} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-xs" style={{ color: C.muted }}>{d.name}</span>
                </div>
                <span className="text-xs font-semibold tabular-nums" style={{ color: C.text }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ── Bottom row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weather */}
        <GlassCard delay={0.17}>
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="w-4 h-4" style={{ color: '#38BDF8' }} />
            <span className="card-title">Weather Conditions</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black" style={{ color: C.text }}>28°</div>
            <div>
              <p className="font-medium text-sm" style={{ color: '#7dd3fc' }}>Partly Cloudy</p>
              <p className="text-xs mt-0.5" style={{ color: '#475569' }}>Ludhiana, Punjab</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Thermometer, label: 'Humidity', value: '62%' },
              { icon: Wind,        label: 'Wind',     value: '12 km/h' },
              { icon: Droplets,    label: 'Rain',     value: '20%' },
            ].map(w => (
              <div key={w.label} className="rounded-xl p-2.5 text-center"
                style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.1)' }}>
                <w.icon className="mx-auto mb-1" style={{ width: 13, height: 13, color: '#38BDF8' }} />
                <p className="text-xs font-semibold" style={{ color: C.text }}>{w.value}</p>
                <p className="text-[10px]" style={{ color: '#475569' }}>{w.label}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Field Status */}
        <GlassCard delay={0.2}>
          <span className="card-title block mb-4">Field Status</span>
          <div className="space-y-3.5">
            {[
              { field: 'Field A — North', status: 'Healthy',   pct: 92, c: '#22C55E' },
              { field: 'Field B — South', status: 'Moderate',  pct: 68, c: '#F59E0B' },
              { field: 'Field C — East',  status: 'Attention', pct: 41, c: '#EF4444' },
              { field: 'Field D — West',  status: 'Healthy',   pct: 87, c: '#22C55E' },
            ].map(f => (
              <div key={f.field}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span style={{ color: '#94A3B8' }}>{f.field}</span>
                  <span className="font-semibold" style={{ color: f.c }}>{f.status}</span>
                </div>
                <div className="progress-track h-1.5">
                  <motion.div className="h-full progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${f.pct}%` }}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                    style={{ background: `linear-gradient(90deg, ${f.c}cc, ${f.c})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Timeline */}
        <GlassCard delay={0.23}>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4" style={{ color: '#38BDF8' }} />
            <span className="card-title">Recent Activity</span>
          </div>
          <div className="space-y-3">
            {timeline.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex gap-2.5 items-start"
              >
                <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                  style={{
                    background: item.type === 'success' ? 'rgba(34,197,94,0.12)' :
                                item.type === 'warning' ? 'rgba(245,158,11,0.12)' : 'rgba(56,189,248,0.12)',
                  }}>
                  <item.icon style={{
                    width: 10, height: 10,
                    color: item.type === 'success' ? '#22C55E' : item.type === 'warning' ? '#F59E0B' : '#38BDF8',
                  }} />
                </div>
                <div>
                  <p className="text-[11px] leading-tight" style={{ color: '#CBD5E1' }}>{item.event}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: '#334155' }}>{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <p className="text-center text-[11px] pt-1 pb-3" style={{ color: '#1e3a52' }}>
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </p>
    </div>
  )
}
