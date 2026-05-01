import { useAxisSimulation } from '../context/AxisSimulationContext'

export function MemoryPanel() {
  const { memoryAction } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">Adaptive Preference Memory (Knox Vault Simulated)</h2>
      <p className="panel-subtitle">
        Stored inside Knox Vault secure personalization layer (simulated)
      </p>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-sm">
        {memoryAction === 'accept' && (
          <ul className="space-y-1 text-slate-700">
            <li>Tone preference reinforced</li>
            <li>Intervention timing optimized</li>
            <li>Suppression window updated</li>
          </ul>
        )}
        {memoryAction === 'later' && (
          <p className="text-slate-700">Retry window scheduled after 45 minutes</p>
        )}
        {memoryAction === 'decline' && (
          <p className="text-slate-700">Intervention class suppressed for 48 hours</p>
        )}
        {memoryAction === 'none' && (
          <p className="text-slate-500">Awaiting intervention response...</p>
        )}
      </div>
    </article>
  )

}
