import { METRICS, VALIDATION_METRICS, TIMELINE_STEPS } from '../data/axisData'

export function ValidationMetricsPanel() {
  return (
    <article className="panel-card !p-0 overflow-hidden border-white/60 bg-white/40">
      <div className="bg-slate-900 px-6 py-4">
        <h2 className="font-display text-sm font-bold tracking-widest text-white uppercase">ML Validation Metrics</h2>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {VALIDATION_METRICS.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{metric.label}</p>
              <p className="mt-1 font-display text-2xl font-bold text-slate-900">{metric.value}</p>
              <p className="mt-1 text-[9px] font-medium text-slate-500">{metric.detail}</p>
            </div>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Key Performance Metrics (KPI)</h3>
          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
            Validation Approach Verified
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col rounded-xl border border-slate-100 bg-white/60 px-4 py-3 shadow-sm transition-all hover:border-blue-200">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold text-slate-700 leading-tight">{metric.label}</p>
                <p className="text-lg font-bold text-emerald-600">
                  {metric.value}
                </p>
              </div>
              <p className="mt-1 text-[9px] font-medium text-slate-400 line-clamp-1">{metric.method}</p>
              <div className="mt-1.5 flex items-center justify-between border-t border-slate-100 pt-1.5">
                <span className="text-[9px] font-bold uppercase text-emerald-500">
                  Target
                </span>
                <span className="text-[9px] font-bold text-slate-600">{metric.target}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-emerald-50/50 p-2 border border-emerald-100/50">
          <p className="text-[10px] text-emerald-700/70 font-medium leading-relaxed italic text-center">
            "Performance metrics validated via diary studies, session logs, and Galaxy AI user surveys."
          </p>
        </div>

        <div className="mt-8 rounded-[1.5rem] bg-slate-900 p-6 text-white">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recording Timeline Simulation</h3>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-emerald-400">Verifiable Loop</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TIMELINE_STEPS.map((step) => (
              <div key={step.range} className="rounded-xl bg-white/5 p-3 border border-white/10">
                <p className="text-[10px] font-extrabold text-blue-400">{step.range}</p>
                <p className="mt-1 text-xs font-medium text-slate-300 leading-snug">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
