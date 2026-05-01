const layers = [
  {
    title: 'Layer 0: Signal Sources',
    body: 'UsageStatsManager, Samsung Health SDK, CalendarContract, NotificationListenerService, and valence proxy signals.',
  },
  {
    title: 'Layer 1: Trajectory Modeling',
    body: 'Composite Load L(t) plus Drift Rate and Spiral Index against 7-day personal baseline.',
  },
  {
    title: 'Layer 2: Classification + Explainability',
    body: '4-type stress classification with SHAP-style feature attribution exposed in UI.',
  },
  {
    title: 'Layer 3: Zone Resolver',
    body: 'Zone 0-5 trajectory mapping and escalation state handling.',
  },
  {
    title: 'Layer 4: Empathy Engine',
    body: 'Constraint-driven intervention generation with context and safety rules.',
  },
  {
    title: 'Layer 5: Delivery Router',
    body: 'Phone, Watch, DeX/Laptop, and SmartThings surface routing logic.',
  },
  {
    title: 'Layer 6: Adaptive Memory',
    body: 'Accept/Later/Decline feedback updates procedural policy state and suppression windows.',
  },
]

const surfaces = [
  'Galaxy Watch: zone ring + subtle haptic cue',
  'Galaxy Phone: Now Bar intervention card',
  'Galaxy Laptop/DeX: Focus shield + suppression window',
  'SmartThings: wind-down context orchestration',
]

export function ArchitecturePage() {
  return (
    <div className="space-y-4">
      <article className="panel-card">
        <h2 className="panel-title">System Architecture Blueprint (Frontend Simulation)</h2>
        <p className="panel-subtitle">
          Project-style execution view showing deployable structure even without backend runtime.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {layers.map((layer) => (
            <div key={layer.title} className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-sm font-semibold text-slate-800">{layer.title}</p>
              <p className="mt-1 text-sm text-slate-600">{layer.body}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="panel-card">
        <h2 className="panel-title">Cross-Device Experience Mapping</h2>
        <p className="panel-subtitle">One cognitive state orchestrated across Galaxy surfaces</p>

        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
          {surfaces.map((item) => (
            <div key={item} className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}
