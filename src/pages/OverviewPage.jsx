import { AgentPipelinePanel } from '../components/AgentPipelinePanel'
import { ClassifierPanel } from '../components/ClassifierPanel'
import { ModeToggleCard } from '../components/ModeToggleCard'
import { SignalStreamPanel } from '../components/SignalStreamPanel'
import { TrajectoryPanel } from '../components/TrajectoryPanel'
import { ZoneRingCard } from '../components/ZoneRingCard'

export function OverviewPage() {
  return (
    <>
      <main className="grid grid-cols-1 gap-4 xl:grid-cols-[1.06fr_1fr_1fr]">
        <SignalStreamPanel />
        <div className="space-y-4">
          <TrajectoryPanel />
          <ZoneRingCard />
        </div>
        <div className="space-y-4">
          <ModeToggleCard />
          <ClassifierPanel />
        </div>
      </main>

      <section className="mt-4">
        <AgentPipelinePanel />
      </section>
    </>
  )
}
