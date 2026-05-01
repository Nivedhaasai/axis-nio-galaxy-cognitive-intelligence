import { useAxisSimulation } from '../context/AxisSimulationContext'

export function ModeToggleCard() {
  const { mode, setMode } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">Baseline vs AXIS Mode</h2>
      <p className="panel-subtitle">Within-subject baseline vs prototype comparison simulation</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('baseline')}
          className={`toggle-btn ${mode === 'baseline' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'}`}
        >
          Baseline Week
        </button>
        <button
          type="button"
          onClick={() => setMode('axis')}
          className={`toggle-btn ${mode === 'axis' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'}`}
        >
          AXIS Active Week
        </button>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
        Baseline: signals rise only, no trajectory detection, classification, or intervention.
        AXIS: full signal to trajectory to intervention feedback loop is active.
      </div>
    </article>
  )
}
