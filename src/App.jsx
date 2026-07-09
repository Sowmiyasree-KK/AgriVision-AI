import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import WeedDetection from './pages/WeedDetection'
import WeedHeatmap from './pages/WeedHeatmap'
import DroneSpray from './pages/DroneSpray'
import AIAnalytics from './pages/AIAnalytics'
import Reports from './pages/Reports'

const pages = {
  dashboard: Dashboard,
  detection: WeedDetection,
  heatmap: WeedHeatmap,
  drone: DroneSpray,
  analytics: AIAnalytics,
  reports: Reports,
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const PageComponent = pages[activePage]

  return (
    <div className="flex h-screen overflow-hidden grid-bg bg-app">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header sidebarOpen={sidebarOpen} />
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="h-full"
            >
              <PageComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
