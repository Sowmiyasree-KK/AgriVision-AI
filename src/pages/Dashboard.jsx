import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import {
  Leaf, Bug, Target, Droplets, Sprout, Cloud, Thermometer,
  Wind, CheckCircle, Clock, AlertTriangle, TrendingUp
} from 'lucide-react'
import StatCard from '../components/StatCard'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const weeklyData = [
  { day: 'Mon', weeds: 42, accuracy: 94 },
  { day: 'Tue', weeds: 38, accuracy: 95 },
  { day: 'Wed', weeds: 55, accuracy: 93 },
  { day: 'Thu', weeds: 31, accuracy: 97 },
  { day: 'Fri', weeds: 47, accuracy: 96 },
  { day: 'Sat', weeds: 29, accuracy: 98 },
  { day: 'Sun', weeds: 22, accuracy: 97 },
]

const pieData = [
  { name: 'Healthy', value: 78, color: '#10b981' },
  { name: 'Weed Infested', value: 14, color: '#f59e0b' },
  { name: 'Critical', value: 8, color: '#ef4444' },
]

const timeline = [
  { time: '08:45 AM', event: 'AI scan completed — Field A', type: 'success', icon: CheckCircle },
  { time: '09:12 AM', event: 'High weed density detected — Zone 3', type: 'warning', icon: AlertTriangle },
  { time: '10:30 AM', event: 'Drone spray initiated — Field B', type: 'info', icon: Droplets },
  { time: '11:05 AM', event: 'Sensor data updated — All zones', type: 'success', icon: CheckCircle },
  { time: '01:20 PM', event: 'Report generated successfully', type: 'success', icon: CheckCircle },
]

export default function Dashboard() {
  return (
    <div className="p-6 min-h-screen">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative rounded-3xl overflow-hidden mb-8 p-8"
        style={{
          background: 'linear-gradient(135deg, #0B3D2E 0%, #064e3b 40%, #065f46 70%, #0f172a 100%)'
        }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #10b981 0%, transparent 50%), radial-gradient(circle at 80% 20%, #34d399 0%, transparent 40%)'
          }}
        />
        <div className="relative flex items-center justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-emerald-400 text-sm font-medium tracking-widest uppercase mb-2"
            >
              AI-Powered Precision Agriculture
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-black text-white mb-2 glow-text"
            >
              WEEDWISE <span className="text-emerald-400">AI</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-emerald-300/70 text-sm"
            >
              Smart Weed Detection & Crop Monitoring Dashboard
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:flex items-center gap-6"
          >
            <div className="text-center">
              <div className="text-3xl font-black text-emerald-400 glow-text">97.3%</div>
              <div className="text-xs text-emerald-600 mt-1">Detection Accuracy</div>
            </div>
            <div className="w-px h-12 bg-emerald-800" />
            <div className="text-center">
              <div className="text-3xl font-black text-white">Active</div>
              <div className="text-xs text-emerald-600 mt-1">System Status</div>
            </div>
          </motion.div>
        </div>
        {/* Pulse dot */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
          </span>
          <span className="text-emerald-400 text-xs">LIVE</span>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <StatCard icon={Leaf} label="Field Area" value="248" unit="acres" color="#10b981" trend={2.1} delay={0.05} />
        <StatCard icon={Bug} label="Weeds Detected" value="1,247" unit="" color="#f59e0b" trend={-8.3} delay={0.1} />
        <StatCard icon={Target} label="Accuracy" value="97.3" unit="%" color="#6366f1" trend={1.2} delay={0.15} />
        <StatCard icon={Droplets} label="Spray Efficiency" value="94.1" unit="%" color="#0ea5e9" trend={3.4} delay={0.2} />
        <StatCard icon={Sprout} label="Healthy Crop" value="78" unit="%" color="#22c55e" trend={5.1} delay={0.25} />
        <StatCard icon={TrendingUp} label="Zones Scanned" value="12" unit="/14" color="#a78bfa" trend={0} delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Weekly Weed Detection Chart */}
        <GlassCard className="lg:col-span-2" delay={0.2}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Weekly Detection Trend
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="weedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0B3D2E', border: '1px solid #10b981', borderRadius: 12 }}
                labelStyle={{ color: '#10b981' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="weeds" stroke="#10b981" strokeWidth={2.5} fill="url(#weedGrad)" dot={{ fill: '#10b981', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Pie Chart */}
        <GlassCard delay={0.25}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-emerald-400" /> Field Health
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0B3D2E', border: '1px solid #10b981', borderRadius: 12 }}
                itemStyle={{ color: '#e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-emerald-600">{d.name}</span>
                </div>
                <span className="text-white font-medium">{d.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Widget */}
        <GlassCard delay={0.3}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-emerald-400" /> Weather Conditions
          </h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-white">28°</div>
            <div>
              <p className="text-emerald-400 font-medium">Partly Cloudy</p>
              <p className="text-emerald-600 text-sm">Ludhiana, Punjab</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Thermometer, label: 'Humidity', value: '62%' },
              { icon: Wind, label: 'Wind', value: '12 km/h' },
              { icon: Droplets, label: 'Rain', value: '20%' },
            ].map(w => (
              <div key={w.label} className="bg-emerald-900/20 rounded-xl p-3 text-center">
                <w.icon className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <p className="text-white text-sm font-semibold">{w.value}</p>
                <p className="text-emerald-600 text-xs">{w.label}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Field Status */}
        <GlassCard delay={0.35}>
          <h3 className="text-white font-semibold mb-4">Field Status</h3>
          <div className="space-y-3">
            {[
              { field: 'Field A — North', status: 'Healthy', color: 'emerald', pct: 92 },
              { field: 'Field B — South', status: 'Moderate', color: 'yellow', pct: 68 },
              { field: 'Field C — East', status: 'Attention', color: 'red', pct: 41 },
              { field: 'Field D — West', status: 'Healthy', color: 'emerald', pct: 87 },
            ].map(f => (
              <div key={f.field}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-300">{f.field}</span>
                  <span className={`text-${f.color}-400`}>{f.status}</span>
                </div>
                <div className="h-1.5 bg-emerald-900/40 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.pct}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full rounded-full"
                    style={{
                      background: f.color === 'emerald' ? '#10b981' : f.color === 'yellow' ? '#f59e0b' : '#ef4444'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Timeline */}
        <GlassCard delay={0.4}>
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="flex gap-3"
              >
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                  item.type === 'success' ? 'bg-emerald-500/20' :
                  item.type === 'warning' ? 'bg-yellow-500/20' : 'bg-blue-500/20'
                }`}>
                  <item.icon className={`w-3 h-3 ${
                    item.type === 'success' ? 'text-emerald-400' :
                    item.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                  }`} />
                </div>
                <div>
                  <p className="text-emerald-200 text-xs">{item.event}</p>
                  <p className="text-emerald-700 text-xs">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center text-emerald-800 text-xs pb-2"
      >
        WEEDWISE AI © 2026 | AI for Sustainable Precision Agriculture
      </motion.div>
    </div>
  )
}
