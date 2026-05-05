import { SIGNALS, SIGNAL_GROUPS, clamp, sparkPath, statusClass } from '../data/axisData'
import { useAxisSimulation } from '../context/AxisSimulationContext'

const CONTEXTUAL_KEYS = new Set(['s7', 's8', 's9', 's10'])

function SignalCard({ signal, history, latest }) {
  const values = history.map((item) => item[signal.key])
  const min = Math.min(...values)
  const max = Math.max(...values)
  const ratio =
    signal.higherIsRisk
      ? (latest[signal.key] - signal.start) / (signal.end - signal.start)
      : (signal.start - latest[signal.key]) / (signal.start - signal.end)

  const isContextual = CONTEXTUAL_KEYS.has(signal.key)
  const borderClass = isContextual
    ? 'border-indigo-200/70 bg-indigo-50/40'
    : 'border-slate-200/80 bg-white/80'
  const strokeDefault = isContextual ? '#6366f1' : '#22c55e'

  return (
    <article className={`rounded-2xl border p-3 transition-colors duration-300 ${borderClass}`}>
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-slate-700">{signal.label}</p>
        <span className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${statusClass(clamp(ratio, 0, 1))}`} />
      </div>
      <div className="mb-2 flex items-end justify-between">
        <p className="font-mono text-lg font-semibold text-slate-900">
          {latest[signal.key].toFixed(signal.key === 's5' || signal.key === 's9' || signal.key === 's10' ? 2 : 1)}
          <span className="ml-1 text-xs font-medium text-slate-500">{signal.unit}</span>
        </p>
        <p className="text-xs text-slate-500">
          range {min.toFixed(1)} – {max.toFixed(1)}
        </p>
      </div>

      <svg viewBox="0 0 180 44" className="h-10 w-full">
        <path
          d={sparkPath(values)}
          fill="none"
          stroke={ratio > 0.7 ? '#ef4444' : ratio > 0.35 ? '#f59e0b' : strokeDefault}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </article>
  )
}

export function SignalStreamPanel() {
  const { history, latest } = useAxisSimulation()

  return (
    <section className="panel-card space-y-5">
      <div>
        <h2 className="panel-title">Passive Galaxy Telemetry Signals (Simulated)</h2>
        <p className="panel-subtitle">Simulated UsageStatsManager + Samsung Health SDK telemetry</p>
      </div>

      {SIGNAL_GROUPS.map((group, groupIdx) => {
        const groupSignals = group.keys.map((key) => SIGNALS.find((s) => s.key === key))
        const isContextual = group.id === 'contextual'

        return (
          <div key={group.id}>
            {/* Divider between groups */}
            {groupIdx > 0 && (
              <div className="signal-group-divider mb-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
              </div>
            )}

            {/* Group header */}
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  isContextual ? 'bg-indigo-400' : 'bg-blue-400'
                }`}
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-600">
                  {group.title}
                </p>
                <p className="text-[0.65rem] font-medium text-slate-400">{group.subtitle}</p>
              </div>
            </div>

            {/* Signal cards grid — 2 columns on all sizes, responsive */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {groupSignals.map((signal) => (
                <SignalCard
                  key={signal.key}
                  signal={signal}
                  history={history}
                  latest={latest}
                />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
