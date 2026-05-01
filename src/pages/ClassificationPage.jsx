import { ClassifierPanel } from '../components/ClassifierPanel'
import { SignalStreamPanel } from '../components/SignalStreamPanel'
import { TrajectoryPanel } from '../components/TrajectoryPanel'
import { ZoneRingCard } from '../components/ZoneRingCard'

export function ClassificationPage() {
  return (
    <main className="grid grid-cols-1 gap-4 xl:grid-cols-[1.06fr_1fr_1fr]">
      <SignalStreamPanel />
      <div className="space-y-4">
        <TrajectoryPanel />
        <ZoneRingCard />
      </div>
      <div className="space-y-4">
        <ClassifierPanel />
        <article className="panel-card">
          <h2 className="panel-title">4-Type Stress Taxonomy</h2>
          <p className="panel-subtitle">Task Overload, Decision Fatigue, Social Overload, Temporal Compression</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Task Overload: high fragmentation + calendar compression + rising Drift Rate</li>
            <li>Decision Fatigue: shallow sessions + cross-task interruptions + typing decay</li>
            <li>Social Overload: notification lag + HRV rise + negative valence proxy</li>
            <li>Temporal Compression: calendar crunch + Spiral Index escalation trend</li>
          </ul>
        </article>
      </div>
    </main>
  )
}
