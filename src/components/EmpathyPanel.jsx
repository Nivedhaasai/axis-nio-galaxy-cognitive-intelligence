import { useAxisSimulation } from '../context/AxisSimulationContext'

export function EmpathyPanel() {
  const { interventionVisible, mode, setMemoryAction } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">On-Device Empathy Engine</h2>
      <p className="panel-subtitle">
        Generated locally using constrained SLM architecture (simulated Phi-3 Mini inference)
      </p>

      {interventionVisible ? (
        <>
          <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-slate-700">
            You have multiple overlapping tasks before 4 PM. Want me to reduce interruptions until submission time?
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMemoryAction('accept')}
              className="response-btn bg-emerald-500 text-white hover:bg-emerald-600"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => setMemoryAction('later')}
              className="response-btn bg-amber-500 text-white hover:bg-amber-600"
            >
              Later
            </button>
            <button
              type="button"
              onClick={() => setMemoryAction('decline')}
              className="response-btn bg-rose-500 text-white hover:bg-rose-600"
            >
              Decline
            </button>
          </div>
        </>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-5 text-sm text-slate-600">
          {mode === 'baseline'
            ? 'Baseline Week mode: intervention engine disabled.'
            : 'Intervention card appears after classification trigger.'}
        </div>
      )}
    </article>
  )
}
