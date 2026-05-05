import { CognitiveStateBanner } from '../components/CognitiveStateBanner'
import { TrajectoryChart } from '../components/TrajectoryChart'
import { ShapDriverCards } from '../components/ShapDriverCards'
import { ZoneRing } from '../components/ZoneRing'
import { StressClassification } from '../components/StressClassification'
import { InterventionCard } from '../components/InterventionCard'
import { ModeToggleCard } from '../components/ModeToggleCard'

export function OverviewPage() {
  return (
    <div className="space-y-6">
      {/* 1. Full-width Sticky Banner */}
      <CognitiveStateBanner />

      <main className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Primary Narrative: Trajectory + Drivers */}
        <div className="space-y-6 lg:col-span-8">
          {/* 2. Trajectory Engine (Dominant) */}
          <TrajectoryChart />
          
          {/* 3. Explainability Drivers */}
          <ShapDriverCards />
        </div>

        {/* Secondary Details: State + Classification + Intervention */}
        <div className="space-y-6 lg:col-span-4">
          {/* 5. Zone Ring (Contextualized) */}
          <ZoneRing />

          {/* 4. Stress Classification */}
          <StressClassification />

          {/* 6. Intervention (Human-centric) */}
          <InterventionCard />

          <ModeToggleCard />
        </div>
      </main>

    </div>
  )
}
