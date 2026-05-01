import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function TrajectoryPanel() {
  const { mode, latest, trajectoryHistory, activeZone } = useAxisSimulation()

  return (
    <section className="panel-card space-y-4">
      <div>
        <h2 className="panel-title">Cognitive Trajectory Engine</h2>
        <p className="panel-subtitle">
          Trajectory computed from Drift Rate + Spiral Index relative to 7-day personal baseline
        </p>
      </div>

      {mode === 'baseline' ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm text-slate-600">
          Baseline Week mode: trajectory model and zone inference intentionally disabled.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3">
            <article className="kpi-card">
              <p className="kpi-label">L(t)</p>
              <p className="kpi-value">{latest.loadScore.toFixed(2)}</p>
            </article>
            <article className="kpi-card">
              <p className="kpi-label">Drift Rate</p>
              <p className="kpi-value">+{latest.driftRate.toFixed(2)}</p>
            </article>
            <article className="kpi-card">
              <p className="kpi-label">Spiral Index</p>
              <p className="kpi-value">+{latest.spiralIndex.toFixed(2)}</p>
            </article>
          </div>

          <div className="h-44 rounded-2xl border border-slate-200/80 bg-white/80 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trajectoryHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d9e3f1" />
                <XAxis dataKey="t" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line dataKey="load" stroke="#2563eb" strokeWidth={2.3} dot={false} />
                <Line dataKey="dr" stroke="#f97316" strokeWidth={2.1} dot={false} />
                <Line dataKey="si" stroke="#7c3aed" strokeWidth={2.1} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white/85 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Current Zone</p>
        <p className="mt-1 text-xl font-semibold text-slate-900">
          Zone {activeZone.id} - {activeZone.name}
        </p>
      </div>
    </section>
  )
}
