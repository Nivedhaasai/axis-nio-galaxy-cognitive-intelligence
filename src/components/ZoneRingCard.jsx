import { useAxisSimulation } from '../context/AxisSimulationContext'

export function ZoneRingCard() {
  const { zones, activeZone } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">Zone Ring Visualization</h2>
      <p className="panel-subtitle">
        Trajectory computed from Drift Rate + Spiral Index relative to 7-day personal baseline
      </p>

      <div className="mt-3 flex flex-col items-center gap-3 md:flex-row md:justify-between">
        <div
          className="zone-ring"
          style={{
            background: `conic-gradient(${activeZone.color} ${((activeZone.id + 1) / 6) * 360}deg, #dce6f4 0deg)`,
          }}
        >
          <div className="zone-ring-inner">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Zone {activeZone.id}
            </p>
            <p className="text-sm font-semibold text-slate-900">{activeZone.name}</p>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-1 text-xs text-slate-600 md:grid-cols-2">
          {zones.map((zone) => (
            <li key={zone.id} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: zone.color }} />
              Zone {zone.id} {zone.name}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
