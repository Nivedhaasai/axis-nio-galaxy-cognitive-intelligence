import { useAxisSimulation } from '../context/AxisSimulationContext'

export function PrivacyPanel() {
  const { privacyExpanded, setPrivacyExpanded, clearAllData } = useAxisSimulation()

  return (
    <article className="panel-card">
      <button
        type="button"
        onClick={() => setPrivacyExpanded((current) => !current)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <h2 className="panel-title">Privacy-First Architecture</h2>
          <p className="panel-subtitle">Simulated on-device storage only</p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          {privacyExpanded ? 'Hide' : 'Show'}
        </span>
      </button>

      {privacyExpanded && (
        <div className="mt-3 space-y-2 text-sm text-slate-700">
          <p>Raw audio stored: NO</p>
          <p>Message content stored: NO</p>
          <p>App content stored: NO</p>
          <p>Location coordinates stored: NO</p>
          <p>Behavioral aggregates stored: YES</p>

          <button
            type="button"
            onClick={clearAllData}
            className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-rose-600"
          >
            Delete all AXIS data
          </button>
        </div>
      )}
    </article>
  )
}
