import { METRICS, TIMELINE_STEPS } from '../data/axisData'

export function ValidationMetricsPanel() {
  return (
    <article className="panel-card">
      <h2 className="panel-title">Prototype Evaluation Metrics</h2>
      <p className="panel-subtitle">Simulated pilot diary-study metrics (Phase-1 validation design)</p>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {METRICS.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
            <p className="text-xs text-slate-500">{metric.label}</p>
            <p className="text-lg font-semibold text-slate-900">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">Demo Timeline</p>
        <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-slate-700 md:grid-cols-2">
          {TIMELINE_STEPS.map((step) => (
            <div key={step.range} className="rounded-md bg-white/80 px-2 py-1">
              <p className="font-semibold">{step.range}</p>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}
