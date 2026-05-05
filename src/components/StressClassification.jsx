import { useAxisSimulation } from '../context/AxisSimulationContext'

export function StressClassification() {
  const { stressType, classificationVisible, mode } = useAxisSimulation()

  return (
    <article className="panel-card overflow-hidden !p-0 border-white/60 bg-white/40">
      <div className="bg-slate-900 px-6 py-4">
        <h2 className="font-display text-sm font-bold tracking-widest text-white uppercase">Cognitive Insights Agent</h2>
      </div>

      <div className="p-6">
        {!classificationVisible ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-4 rounded-full bg-slate-100 p-4">
              <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 00.995-.858l.757-5.3a1 1 0 00-.995-1.142H12.2a1 1 0 01-1-1V4a1 1 0 00-1.995-.1l-1 9A1 1 0 009 14h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1V7a1 1 0 00-2 0v10a1 1 0 001 1z" />
              </svg>
            </div>
            <p className="text-sm font-bold text-slate-600">Calibration Stage</p>
            <p className="mt-1 text-xs font-medium text-slate-400">
              {mode === 'baseline' ? 'Insights disabled in baseline mode' : 'Waiting for sufficient trajectory data...'}
            </p>
          </div>
        ) : (
          <div className="animate-panelReveal">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600">Stress Type Classified</p>
                <h3 className="font-display text-2xl font-bold text-slate-900">{stressType?.label || 'General Load'}</h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Confidence</p>
                <p className="font-display text-xl font-bold text-emerald-600">{(stressType?.confidence * 100 || 85).toFixed(0)}%</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-white/60 p-4 border border-white">
                <p className="text-[11px] font-bold text-slate-700 leading-relaxed">
                  {stressType?.description} AI Agent has cross-referenced behavioral telemetry with affective vocal cues to confirm signature.
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 rounded-xl bg-slate-900 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-slate-800 transition-colors">
                  View SHAP Explanation
                </button>
                <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors">
                  Report Accuracy
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
