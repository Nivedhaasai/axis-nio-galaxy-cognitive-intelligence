import { useState } from 'react'
import { useAxisSimulation } from '../context/AxisSimulationContext'
import { clamp, statusClass, sparkPath } from '../data/axisData'

export function ShapDriverCards() {
  const { topDrivers, latest, history, signals } = useAxisSimulation()
  const [showAll, setShowAll] = useState(false)

  // Remaining signals not in top 3
  const secondarySignals = signals.filter(s => !topDrivers.find(td => td.key === s.key))

  return (
    <section className="space-y-6">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Top Cognitive Drivers (SHAP)</h3>
        <p className="text-xs font-medium text-slate-400 italic">Real-time feature attribution explaining current Drift Rate</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {topDrivers.map((driver, idx) => {
          const values = history.map((item) => item[driver.key])
          const ratio = driver.higherIsRisk
            ? (latest[driver.key] - driver.start) / (driver.end - driver.start)
            : (driver.start - latest[driver.key]) / (driver.start - driver.end)

          return (
            <article 
              key={driver.key} 
              className={`panel-card relative overflow-hidden transition-all hover:translate-y-[-2px] border-2 ${idx === 0 ? 'border-blue-200' : 'border-white/60'}`}
            >
              <div className="absolute right-3 top-3">
                <span className={`block h-3 w-3 rounded-full ${statusClass(clamp(ratio, 0, 1))}`} />
              </div>
              
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Impact #{idx + 1}</p>
              <h4 className="mt-1 font-display text-sm font-bold text-slate-900 leading-tight">{driver.label}</h4>
              
              <div className="mt-4 flex items-baseline justify-between">
                <div className="font-display text-2xl font-bold text-slate-900">
                  {latest[driver.key].toFixed(driver.key === 's5' || driver.key === 's9' || driver.key === 's10' ? 2 : 1)}
                  <span className="ml-1 text-xs font-bold text-slate-400">{driver.unit}</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-blue-600">+{(driver.impact * 100).toFixed(0)}% contribution</p>
                </div>
              </div>

              <div className="mt-4 h-12">
                <svg viewBox="0 0 180 44" className="h-full w-full">
                  <path
                    d={sparkPath(values)}
                    fill="none"
                    stroke={ratio > 0.7 ? '#ef4444' : ratio > 0.35 ? '#f59e0b' : '#3b82f6'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              <p className="mt-3 text-[10px] font-medium text-slate-500 leading-relaxed bg-slate-50 p-2 rounded-lg">
                {driver.impact > 0.12 ? 'Significant deviation from personal baseline detected.' : 'Moderate fluctuation observed in this channel.'}
              </p>
            </article>
          )
        })}
      </div>

      <div className="pt-2">
        <button 
          onClick={() => setShowAll(!showAll)}
          className="flex items-center gap-2 rounded-xl bg-white/50 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-slate-600 border border-slate-200 hover:bg-white transition-all shadow-sm"
        >
          {showAll ? 'Hide Secondary Signals' : `View All Signals (${signals.length})`}
          <svg className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {showAll && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 animate-panelReveal">
            {secondarySignals.map((signal) => {
              const values = history.map((item) => item[signal.key])
              const ratio = signal.higherIsRisk
                ? (latest[signal.key] - signal.start) / (signal.end - signal.start)
                : (signal.start - latest[signal.key]) / (signal.start - signal.end)
              
              return (
                <div key={signal.key} className="rounded-2xl border border-white/60 bg-white/40 p-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-[10px] font-bold text-slate-600">{signal.label}</p>
                    <span className={`h-1.5 w-1.5 rounded-full ${statusClass(clamp(ratio, 0, 1))}`} />
                  </div>
                  <p className="mt-1 font-mono text-xs font-bold text-slate-900">
                    {latest[signal.key].toFixed(1)} <span className="text-[9px] font-medium text-slate-400">{signal.unit}</span>
                  </p>
                  <div className="mt-2 h-6">
                    <svg viewBox="0 0 180 44" className="h-full w-full">
                      <path
                        d={sparkPath(values)}
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.5"
                      />
                    </svg>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
