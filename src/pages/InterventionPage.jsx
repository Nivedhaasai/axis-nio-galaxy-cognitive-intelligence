import { EmpathyPanel } from '../components/EmpathyPanel'
import { MemoryPanel } from '../components/MemoryPanel'
import { PrivacyPanel } from '../components/PrivacyPanel'
import { ValidationMetricsPanel } from '../components/ValidationMetricsPanel'

export function InterventionPage() {
  return (
    <main className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
      <div className="space-y-4">
        <EmpathyPanel />
        <MemoryPanel />
      </div>
      <div className="space-y-4">
        <PrivacyPanel />
        <ValidationMetricsPanel />
      </div>
    </main>
  )
}
