import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { ArchitecturePage } from './pages/ArchitecturePage'
import { ClassificationPage } from './pages/ClassificationPage'
import { ComparisonPage } from './pages/ComparisonPage'
import { InterventionPage } from './pages/InterventionPage'
import { OverviewPage } from './pages/OverviewPage'
import { ValidationPage } from './pages/ValidationPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/classification" element={<ClassificationPage />} />
        <Route path="/intervention" element={<InterventionPage />} />
        <Route path="/comparison" element={<ComparisonPage />} />
        <Route path="/validation" element={<ValidationPage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
