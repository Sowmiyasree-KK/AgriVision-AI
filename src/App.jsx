import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import WeedDetection from './pages/WeedDetection'
import WeedHeatmap from './pages/WeedHeatmap'
import DroneSpray from './pages/DroneSpray'
import SensorMonitoring from './pages/SensorMonitoring'
import AIAnalytics from './pages/AIAnalytics'
import Reports from './pages/Reports'

const pages = {
  dashboard: Dashboard,
  detection: WeedDetection,
  heatmap: WeedHeatmap,
  drone: DroneSpray,
  sensors: SensorMonitoring,
  analytics: AIAnalytics,
  reports: Reports,
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const PageComponent = pages[activePage]

  return (
    <div className="flex h-screen overflow-hidden grid-bg">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <main
        className="flex-1 overflow-y-auto transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? 0 : 0 }}
      >
        <PageComponent />
      </main>
    </div>
  )
}
