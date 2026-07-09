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
  { week: 'W1', weeds: 180, healthy: 820 }, { week: 'W2', weeds: 155, healthy: 845 },
  { week: 'W3', weeds: 210, healthy: 790 }, { week: 'W4', weeds: 130, healthy: 870 },
  { week: 'W5', weeds: 95,  healthy: 905 }, { week: 'W6', weeds: 75,  healthy: 925 },
]
const accuracyData = Array.from({ length: 10 }, (_, i) => ({
  model: `Run ${i + 1}`,
  accuracy: parseFloat((91 + Math.sin(i * 1.2) * 3 + i * 0.4).toFixed(1)),
}))
const sprayEff = [
  { zone: 'A', efficiency: 96 }, { zone: 'B', efficiency: 88 },
  { zone: 'C', efficiency: 74 }, { zone: 'D', efficiency: 92 },
  { zone: 'E', efficiency: 85 }, { zone: 'F', efficiency: 97 },
]
const cropHealth = [
  { subject: 'Growth Rate',   value: 85 }, { subject: 'Leaf Health',   value: 78 },
  { subject: 'Root Strength', value: 72 }, { subject: 'Yield Forecast',value: 88 },
  { subject: 'Disease Res.',  value: 65 }, { subject: 'Water Uptake',  value: 80 },
]
const weedGrowth = [
  { day: 'Mon', growth: 12 }, { day: 'Tue', growth: 18 }, { day: 'Wed', growth: 15 },
  { day: 'Thu', growth: 22 }, { day: 'Fri', growth: 8 },  { day: 'Sat', growth: 6 }, { day: 'Sun', growth: 10 },
]

const tt = {
  contentStyle: { background: 'rgba(7,27,42,0.97)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 10, fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.4)' },
  itemStyle: { color: '#CBD5E1' },
  labelStyle: { color: '#38BDF8' },
}

const T = ({ c }) => <p className="card-title mb-4">{c}</p>

export default function AIAnalytics() {
  return (
    <div className="p-5 space-y-4">
      <PageHeader title="AI Analytics" subtitle="Model performance, field intelligence & crop insights" icon={BarChart3} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Trend */}
        <GlassCard delay={0.04}>
          <T c="Weekly Weed vs Healthy Crop" />
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={detectionTrend} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="hG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="wG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" />
              <XAxis dataKey="week" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8, color: '#94A3B8' }} />
              <Area type="monotone" dataKey="healthy" name="Healthy" stroke="#22C55E" fill="url(#hG)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="weeds"   name="Weeds"   stroke="#EF4444" fill="url(#wG)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Accuracy */}
        <GlassCard delay={0.08}>
          <T c="Detection Accuracy per Run" />
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={accuracyData} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="aG" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" />
              <XAxis dataKey="model" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[88, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v}%`} />
              <Line type="monotone" dataKey="accuracy" name="Accuracy %"
                stroke="url(#aG)" strokeWidth={2.5}
                dot={{ fill: '#38BDF8', r: 3.5, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#7dd3fc', strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Spray efficiency */}
        <GlassCard delay={0.12}>
          <T c="Spray Efficiency by Zone" />
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={sprayEff} barSize={28} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="bG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#15803d" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" vertical={false} />
              <XAxis dataKey="zone" tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v}%`} />
              <Bar dataKey="efficiency" name="Efficiency %" radius={[8,8,0,0]} fill="url(#bG)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Radar */}
        <GlassCard delay={0.16}>
          <T c="Crop Health Score" />
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={cropHealth}>
              <PolarGrid stroke="rgba(56,189,248,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569', fontSize: 9 }} />
              <Radar name="Score" dataKey="value" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.12} strokeWidth={2} />
              <Tooltip {...tt} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Weed growth full-width */}
        <GlassCard className="lg:col-span-2" delay={0.2}>
          <T c="Daily Weed Growth Rate (This Week)" />
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weedGrowth} barSize={36} margin={{ top: 2, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#b45309" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.07)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...tt} formatter={v => `${v} cm/day`} />
              <Bar dataKey="growth" name="Growth (cm/day)" radius={[8,8,0,0]} fill="url(#gG)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  )
}
