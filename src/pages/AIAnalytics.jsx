import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PolarRadiusAxis, Legend
} from 'recharts'
import { BarChart3 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import PageHeader from '../components/PageHeader'

const detectionTrend = [
  { week: 'W1', weeds: 180, healthy: 820 },
  { week: 'W2', weeds: 155, healthy: 845 },
  { week: 'W3', weeds: 210, healthy: 790 },
  { week: 'W4', weeds: 130, healthy: 870 },
  { week: 'W5', weeds: 95,  healthy: 905 },
  { week: 'W6', weeds: 75,  healthy: 925 },
]

const accuracyData = Array.from({ length: 10 }, (_, i) => ({
  model: `Run ${i + 1}`,
  accuracy: parseFloat((91 + Math.sin(i * 1.2) * 3 + i * 0.4).toFixed(1)),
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
  { subject: 'Growth Rate',   value: 85 },
  { subject: 'Leaf Health',   value: 78 },
  { subject: 'Root Strength', value: 72 },
  { subject: 'Yield Forecast',value: 88 },
  { subject: 'Disease Res.',  value: 65 },
  { subject: 'Water Uptake',  value: 80 },
]

const weedGrowth = [
  { day: 'Mon', growth: 12 },
  { day: 'Tue', growth: 18 },
  { day: 'Wed', growth: 15 },
  { day: 'Thu', growth: 22 },
  { day: 'Fri', growth: 8 },
  { day: 'Sat', growth: 6 },
  { day: 'Sun', growth: 10 },
]

const tt = {
  contentStyle: {
    background: 'rgba(4,14,10,0.95)',
    border: '1px solid rgba(16,185,129,0.2)',
    borderRadius: 10,
    fontSize: 12,
  },
  itemStyle: { color: '#e2e8f0' },
  labelStyle: { color: '#10b981' },
}

function ChartTitle({ children }) {
  return <p className="text-white font-semibold text-sm mb-4">{children}</p>
}

export default function AIAnalytics() {
  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="AI Analytics"
        subtitle="Model performance, field intelligence & crop insights"
        icon={BarChart3}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weed vs Healthy Trend */}
        <GlassCard delay={0.04}>
          <ChartTitle>Weekly Weed vs Healthy Crop</ChartTitle>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={detectionTrend} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="hG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="wG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#ef4444" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" />
              <XAxis dataKey="week" tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Area type="monotone" dataKey="healthy" name="Healthy" stroke="#10b981" fill="url(#hG)" strokeWidth={2} />
              <Area type="monotone" dataKey="weeds"   name="Weeds"   stroke="#ef4444" fill="url(#wG)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Detection Accuracy */}
        <GlassCard delay={0.08}>
          <ChartTitle>Detection Accuracy per Run</ChartTitle>
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={accuracyData} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="accGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" />
              <XAxis dataKey="model" tick={{ fill: '#4b7a5f', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[88, 100]} tick={{ fill: '#4b7a5f', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v}%`} />
              <Line
                type="monotone" dataKey="accuracy" name="Accuracy %"
                stroke="url(#accGrad)" strokeWidth={2.5}
                dot={{ fill: '#6366f1', r: 3.5, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#a78bfa', strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Spray Efficiency */}
        <GlassCard delay={0.12}>
          <ChartTitle>Spray Efficiency by Zone</ChartTitle>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={sprayEff} barSize={28} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="bG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" stopOpacity={1} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" vertical={false} />
              <XAxis dataKey="zone" tick={{ fill: '#4b7a5f', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v}%`} />
              <Bar dataKey="efficiency" name="Efficiency %" radius={[6,6,0,0]} fill="url(#bG)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Crop Health Radar */}
        <GlassCard delay={0.16}>
          <ChartTitle>Crop Health Score</ChartTitle>
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={cropHealth}>
              <PolarGrid stroke="rgba(16,185,129,0.12)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b7a5f', fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#4b7a5f', fontSize: 9 }} />
              <Radar name="Score" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip {...tt} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Weed Growth — full width */}
        <GlassCard className="lg:col-span-2" delay={0.2}>
          <ChartTitle>Daily Weed Growth Rate (This Week)</ChartTitle>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weedGrowth} barSize={34} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="growG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#f59e0b" stopOpacity={1} />
                  <stop offset="100%" stopColor="#d97706" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.07)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#4b7a5f', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4b7a5f', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v} cm/day`} />
              <Bar dataKey="growth" name="Growth (cm/day)" radius={[8,8,0,0]} fill="url(#growG)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  )
}
