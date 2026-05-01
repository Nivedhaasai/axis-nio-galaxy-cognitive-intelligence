import { SIGNALS, clamp, sparkPath, statusClass } from '../data/axisData'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function SignalStreamPanel() {
  const { history, latest } = useAxisSimulation()

  return (
    <section className="panel-card space-y-4">
      <div>
        <h2 className="panel-title">Passive Galaxy Telemetry Signals (Simulated)</h2>
        <p className="panel-subtitle">Simulated UsageStatsManager + Samsung Health SDK telemetry</p>
      </div>

      <div className="space-y-3">
        {SIGNALS.map((signal) => {
          const values = history.map((item) => item[signal.key])
          const min = Math.min(...values)
          const max = Math.max(...values)
          const ratio =
            signal.higherIsRisk
              ? (latest[signal.key] - signal.start) / (signal.end - signal.start)
              : (signal.start - latest[signal.key]) / (signal.start - signal.end)

          return (
            <article
              key={signal.key}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-3"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <p className="text-xs font-semibold tracking-wide text-slate-700">{signal.label}</p>
                <span className={`mt-0.5 h-2.5 w-2.5 rounded-full ${statusClass(clamp(ratio, 0, 1))}`} />
              </div>
              <div className="mb-2 flex items-end justify-between">
                <p className="font-mono text-lg font-semibold text-slate-900">
                  {latest[signal.key].toFixed(signal.key === 's5' ? 2 : 1)}
                  <span className="ml-1 text-xs font-medium text-slate-500">{signal.unit}</span>
                </p>
                <p className="text-xs text-slate-500">
                  range {min.toFixed(1)} - {max.toFixed(1)}
                </p>
              </div>

              <svg viewBox="0 0 180 44" className="h-10 w-full">
                <path
                  d={sparkPath(values)}
                  fill="none"
                  stroke={ratio > 0.7 ? '#ef4444' : ratio > 0.35 ? '#f59e0b' : '#22c55e'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </article>
          )
        })}
      </div>
    </section>
  )
}
