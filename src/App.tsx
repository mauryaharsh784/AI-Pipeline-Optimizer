import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { PipelineComparison } from '@/pages/PipelineComparison'
import { DebugDashboard } from '@/pages/DebugDashboard'
import { Analytics } from '@/pages/Analytics'
import { CICD } from '@/pages/CICD'
import { Settings } from '@/pages/Settings'
import { About } from '@/pages/About'
import { PipelineRunsProvider } from '@/hooks/usePipelineRuns'

export default function App() {
  return (
    <PipelineRunsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="comparison" element={<PipelineComparison />} />
            <Route path="debug" element={<DebugDashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="cicd" element={<CICD />} />
            <Route path="settings" element={<Settings />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PipelineRunsProvider>
  )
}
