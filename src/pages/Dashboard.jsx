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

const weeklyData = [
  { day: 'Mon', weeds: 42 },
  { day: 'Tue', weeds: 38 },
  { day: 'Wed', weeds: 55 },
  { day: 'Thu', weeds: 31 },
  { day: 'Fri', weeds: 47 },
  { day: 'Sat', weeds: 29 },
  { day: 'Sun', weeds: 22 },
]

const pieData = [
  { name: 'Healthy',       value: 78, color: '#10b981' },
  { name: 'Weed Infested', value: 14, color: '#f59e0b' },
  { name: 'Critical',      value: 8,  color: '#ef4444' },
]

const timeline = [
  { time: '08:45 AM', event: 'AI scan completed — Field A',          type: 'success', icon: CheckCircle },
  { time: '09:12 AM', event: 'High weed density detected — Zone 3',  type: 'warning', icon: AlertTriangle },
  { time: '10:30 AM', event: 'Drone spray initiated — Field B',       type: 'info',    icon: Droplets },
  { time: '11:05 AM', event: 'Sensor data updated — All zones',       type: 'success', icon: CheckCircle },
  { time: '01:20 PM', event: 'Report generated successfully',         type: 'success', icon: CheckCircle },
]

const ttStyle = {
  background: 'rgba(4,14,10,0.95)',
  border: '1px solid rgba(16,185,129,0.25)',
  borderRadius: 10,
  fontSize: 12,
}

export default function Dashboard() {
  return (
    <div className="p-6 space-y-5">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative rounded-2xl overflow-hidden px-7 py-6"
        style={{
          background: 'linear-gradient(120deg, #071f15 0%, #0a3324 35%, #063320 65%, #050d0a 100%)',
          border: '1px solid rgba(16,185,129,0.14)',
          boxShadow: '0 4px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* decorative orbs */}
        <div className="absolute top-0 left-1/3 w-64 h-64 rounded-full opacity-[0.07] blur-3xl pointer-events-none"
          style={{ background: '#10b981', transform: 'translateY(-50%)' }} />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-[0.05] blur-3xl pointer-events-none"
          style={{ background: '#34d399', transform: 'translateY(40%)' }} />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="section-title">AI-Powered Precision Agriculture</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full badge-success font-medium">ACTIVE</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight glow-text">
              WEEDWISE <span className="text-emerald-400">AI</span>
            </h1>
            <p className="text-emerald-700 text-sm mt-1">Smart Weed Detection & Crop Monitoring Dashboard</p>
          </div>

          <div className="hidden md:flex items-center gap-6 flex-shrink-0">
            <div className="text-center">
              <div className="text-2xl font-black text-emerald-400 glow-text tabular-nums">97.3%</div>
              <div className="section-title mt-1">Accuracy</div>
            </div>
            <div className="w-px h-10 bg-emerald-900" />
            <div className="text-center">
              <div className="text-2xl font-black text-white tabular-nums">1,247</div>
              <div className="section-title mt-1">Weeds Found</div>
            </div>
            <div className="w-px h-10 bg-emerald-900" />
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5">
                <div className="dot-pulse" />
                <span className="text-emerald-300 font-bold text-sm">Online</span>
              </div>
              <div className="section-title mt-1">System</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard icon={Leaf}       label="Field Area"      value="248"   unit="ac"   color="#10b981" trend={2.1}  delay={0.04} />
        <StatCard icon={Bug}        label="Weeds Detected"  value="1,247" unit=""     color="#f59e0b" trend={-8.3} delay={0.07} />
        <StatCard icon={Target}     label="Accuracy"        value="97.3"  unit="%"    color="#6366f1" trend={1.2}  delay={0.10} />
        <StatCard icon={Droplets}   label="Spray Efficiency" value="94.1" unit="%"    color="#0ea5e9" trend={3.4}  delay={0.13} />
        <StatCard icon={Sprout}     label="Healthy Crop"    value="78"    unit="%"    color="#22c55e" trend={5.1}  delay={0.16} />
        <StatCard icon={Zap}        label="Zones Scanned"   value="12"    unit="/14"  color="#a78bfa" trend={0}    delay={0.19} />
      </div>

      {/* Row 2: Chart + Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2" delay={0.12}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className="text-white font-semibold text-sm">Weekly Detection Trend</span>
            </div>
            <span className="text-[11px] text-emerald-700 bg-emerald-900/30 px-2.5 py-1 rounded-lg">Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={weeklyData} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="weedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" />
              <XAxis dataKey="day" tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} labelStyle={{ color: '#10b981' }} itemStyle={{ color: '#e2e8f0' }} />
              <Area
                type="monotone" dataKey="weeds" name="Weeds"
                stroke="#10b981" strokeWidth={2} fill="url(#weedGrad)"
                dot={{ fill: '#10b981', r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#10b981', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.16}>
          <div className="flex items-center gap-2 mb-4">
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-semibold text-sm">Field Health</span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie
                data={pieData} cx="50%" cy="50%"
                innerRadius={40} outerRadius={62}
                paddingAngle={3} dataKey="value"
                strokeWidth={0}
              >
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-emerald-600 text-xs">{d.name}</span>
                </div>
                <span className="text-white text-xs font-semibold tabular-nums">{d.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Row 3: Weather + Field Status + Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weather */}
        <GlassCard delay={0.18}>
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-semibold text-sm">Weather Conditions</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black text-white">28°</div>
            <div>
              <p className="text-emerald-300 font-medium text-sm">Partly Cloudy</p>
              <p className="text-emerald-700 text-xs">Ludhiana, Punjab</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Thermometer, label: 'Humidity',  value: '62%' },
              { icon: Wind,        label: 'Wind',      value: '12 km/h' },
              { icon: Droplets,    label: 'Rain',      value: '20%' },
            ].map(w => (
              <div key={w.label}
                className="rounded-xl p-2.5 text-center"
                style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.1)' }}
              >
                <w.icon className="w-3.5 h-3.5 text-emerald-500 mx-auto mb-1" />
                <p className="text-white text-xs font-semibold">{w.value}</p>
                <p className="text-emerald-700 text-[10px]">{w.label}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Field Status */}
        <GlassCard delay={0.21}>
          <span className="text-white font-semibold text-sm block mb-4">Field Status</span>
          <div className="space-y-3">
            {[
              { field: 'Field A — North', status: 'Healthy',   pct: 92, c: '#10b981' },
              { field: 'Field B — South', status: 'Moderate',  pct: 68, c: '#f59e0b' },
              { field: 'Field C — East',  status: 'Attention', pct: 41, c: '#ef4444' },
              { field: 'Field D — West',  status: 'Healthy',   pct: 87, c: '#10b981' },
            ].map(f => (
              <div key={f.field}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-emerald-300">{f.field}</span>
                  <span className="font-medium" style={{ color: f.c }}>{f.status}</span>
                </div>
                <div className="h-1 bg-emerald-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.pct}%` }}
                    transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: f.c }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Timeline */}
        <GlassCard delay={0.24}>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-semibold text-sm">Recent Activity</span>
          </div>
          <div className="space-y-3">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex gap-2.5 items-start"
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  item.type === 'success' ? 'bg-emerald-500/15' :
                  item.type === 'warning' ? 'bg-yellow-500/15' : 'bg-blue-500/15'
                }`}>
                  <item.icon className={`w-2.5 h-2.5 ${
                    item.type === 'success' ? 'text-emerald-400' :
                    item.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                  }`} />
                </div>
                <div>
                  <p className="text-emerald-200 text-[11px] leading-tight">{item.event}</p>
                  <p className="text-emerald-800 text-[10px] mt-0.5">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Footer */}
      <p className="text-center text-emerald-900 text-[11px] pt-1 pb-3">
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </p>
    </div>
  )
}
