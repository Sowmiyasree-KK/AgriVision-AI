import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PolarRadiusAxis
} from 'recharts'
import { BarChart3 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const detectionTrend = [
  { week: 'W1', weeds: 180, healthy: 820 },
  { week: 'W2', weeds: 155, healthy: 845 },
  { week: 'W3', weeds: 210, healthy: 790 },
  { week: 'W4', weeds: 130, healthy: 870 },
  { week: 'W5', weeds: 95, healthy: 905 },
  { week: 'W6', weeds: 75, healthy: 925 },
]

const accuracyData = Array.from({ length: 10 }, (_, i) => ({
  model: `Run ${i + 1}`,
  accuracy: 90 + Math.random() * 8,
}))

const sprayEff = [
  { zone: 'A', efficiency: 96 },
  { zone: 'B', efficiency: 88 },
  { zone: 'C', efficiency: 74 },
  { zone: 'D', efficiency: 92 },
  { zone: 'E', efficiency: 85 },
  { zone: 'F', efficiency: 97 },
]

const cropHealth = [
  { subject: 'Growth Rate', value: 85 },
  { subject: 'Leaf Health', value: 78 },
  { subject: 'Root Strength', value: 72 },
  { subject: 'Yield Forecast', value: 88 },
  { subject: 'Disease Resist.', value: 65 },
  { subject: 'Water Uptake', value: 80 },
]

const weedGrowth = Array.from({ length: 7 }, (_, i) => ({
  day: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i],
  growth: [12, 18, 15, 22, 8, 6, 10][i],
}))

const ttStyle = { background: '#0B3D2E', border: '1px solid #10b981', borderRadius: 12 }

export default function AIAnalytics() {
  return (
    <div className="p-6 min-h-screen">
      <PageHeader
        title="AI Analytics"
        subtitle="Model performance and field intelligence"
        icon={BarChart3}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weed Detection Trend */}
        <GlassCard delay={0.05}>
          <h3 className="text-white font-semibold mb-4">Weekly Weed vs Healthy Crop</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={detectionTrend}>
              <defs>
                <linearGradient id="healthyG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="weedG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
              <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} />
              <Area type="monotone" dataKey="healthy" stroke="#10b981" fill="url(#healthyG)" strokeWidth={2} name="Healthy" />
              <Area type="monotone" dataKey="weeds" stroke="#ef4444" fill="url(#weedG)" strokeWidth={2} name="Weeds" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Detection Accuracy */}
        <GlassCard delay={0.1}>
          <h3 className="text-white font-semibold mb-4">Detection Accuracy per Run</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
              <XAxis dataKey="model" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[88, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} formatter={v => `${v.toFixed(1)}%`} />
              <Line
                type="monotone" dataKey="accuracy" stroke="#6366f1" strokeWidth={2.5}
                dot={{ fill: '#6366f1', r: 4 }} name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Spray Efficiency */}
        <GlassCard delay={0.15}>
          <h3 className="text-white font-semibold mb-4">Spray Efficiency by Zone</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sprayEff} barSize={28}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" vertical={false} />
              <XAxis dataKey="zone" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} formatter={v => `${v}%`} />
              <Bar dataKey="efficiency" name="Efficiency %" radius={[6,6,0,0]} fill="url(#barGrad)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Crop Health Radar */}
        <GlassCard delay={0.2}>
          <h3 className="text-white font-semibold mb-4">Crop Health Score</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={cropHealth}>
              <PolarGrid stroke="rgba(16,185,129,0.15)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 9 }} />
              <Radar name="Health" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Weekly Weed Growth */}
        <GlassCard className="lg:col-span-2" delay={0.25}>
          <h3 className="text-white font-semibold mb-4">Daily Weed Growth Rate (This Week)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weedGrowth} barSize={36}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="growth" name="Growth (cm/day)" radius={[8,8,0,0]} fill="url(#growthGrad)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  )
}
