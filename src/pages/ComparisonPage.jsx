import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ModeToggleCard } from '../components/ModeToggleCard'
import { useAxisSimulation } from '../context/AxisSimulationContext'
import { ZONES } from '../data/axisData'

export function ComparisonPage() {
  const { second, axisZoneId, baselineZoneId, trajectoryHistory, latest, mode } = useAxisSimulation()

  const axisZone = ZONES[axisZoneId]
  const baselineZone = ZONES[baselineZoneId]

  return (
    <div className="space-y-4">
      <ModeToggleCard />

      <main className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="panel-card">
          <h2 className="panel-title">Baseline Week Simulation</h2>
          <p className="panel-subtitle">Signals rise, but no trajectory model, no classifier, no intervention.</p>

          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
            <p>Current second: {second}s</p>
            <p>Zone outcome: Zone {baselineZone.id} - {baselineZone.name}</p>
            <p>Expected risk: overload trend continues without adaptive mitigation.</p>
          </div>

          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            <li>Trajectory engine: disabled</li>
            <li>Stress-type classification: disabled</li>
            <li>Empathy intervention: disabled</li>
            <li>Memory adaptation: disabled</li>
          </ul>
        </article>

        <article className="panel-card">
          <h2 className="panel-title">AXIS Active Week Simulation</h2>
          <p className="panel-subtitle">Same signals replayed, full pipeline enabled for early response.</p>

          <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-slate-700">
            <p>Current second: {second}s</p>
            <p>Zone outcome: Zone {axisZone.id} - {axisZone.name}</p>
            <p>Drift Rate: +{latest.driftRate.toFixed(2)} | Spiral Index: +{latest.spiralIndex.toFixed(2)}</p>
          </div>

          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            <li>Trajectory engine: enabled</li>
            <li>Stress-type classification: {second >= 30 ? 'triggered' : 'pending'}</li>
            <li>Empathy intervention: {second >= 30 ? 'available' : 'pending'}</li>
            <li>Feedback loop: {second >= 40 ? 'active' : 'pending'}</li>
          </ul>
        </article>
      </main>

      <article className="panel-card h-60">
        <h2 className="panel-title">Within-Subject Comparison Trace</h2>
        <p className="panel-subtitle">Credibility over absolute performance: same scenario, different system behavior</p>

        <div className="mt-3 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trajectoryHistory}>
              <XAxis dataKey="t" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line dataKey="load" stroke="#1e3a8a" strokeWidth={2.2} dot={false} name="Composite Load L(t)" />
              {mode === 'axis' && <Line dataKey="dr" stroke="#f97316" strokeWidth={2.1} dot={false} name="Drift Rate" />}
              {mode === 'axis' && <Line dataKey="si" stroke="#7c3aed" strokeWidth={2.1} dot={false} name="Spiral Index" />}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>
    </div>
  )
}
