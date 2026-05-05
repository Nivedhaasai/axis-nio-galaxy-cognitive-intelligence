import { useAxisSimulation } from '../context/AxisSimulationContext'

export function InterventionCard() {
  const { interventionVisible, activeZone, memoryAction, setMemoryAction, stressType } = useAxisSimulation()

  if (!interventionVisible) return null

  return (
    <article className="panel-card !p-0 overflow-hidden border-blue-200 bg-blue-50/30 animate-panelReveal">
      <div className="bg-blue-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold tracking-widest text-white uppercase">Galaxy Empathy Engine</h2>
          <div className="rounded-full bg-blue-400/30 px-3 py-1 text-[10px] font-bold text-white">
            Trajectory Triggered
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm border border-blue-100">
              <span className="text-2xl">🤖</span>
            </div>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-slate-900">
              I notice your cognitive load is rising due to {stressType?.label || 'increased multitasking'}.
            </p>
            <p className="mt-2 text-sm font-medium text-slate-600 leading-relaxed max-w-[400px]">
              Would you like me to temporarily silence non-urgent notifications and prioritize your Deep Focus session? I'll handle the triage while you finish.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button 
            onClick={() => setMemoryAction('accept')}
            className={`flex-1 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
              memoryAction === 'accept' 
                ? 'bg-blue-700 text-white shadow-lg' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Yes, help me focus
          </button>
          <button 
            onClick={() => setMemoryAction('later')}
            className={`flex-1 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
              memoryAction === 'later' 
                ? 'bg-slate-800 text-white shadow-lg' 
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Maybe later
          </button>
          <button 
            onClick={() => setMemoryAction('decline')}
            className={`rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
              memoryAction === 'decline' 
                ? 'bg-rose-600 text-white' 
                : 'bg-white text-rose-600 border border-rose-100 hover:bg-rose-50'
            }`}
          >
            Not now
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-blue-100 pt-4">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Procedural Memory Policy</p>
          </div>
          <p className="text-[10px] font-bold text-slate-400">
            {memoryAction === 'none' ? 'Awaiting response...' : 'Preference learned for future inference.'}
          </p>
        </div>
      </div>
    </article>
  )
}
