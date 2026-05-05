import { useAxisSimulation } from '../context/AxisSimulationContext'

export function ZoneRing() {
  const { activeZone, latest, timeToRisk } = useAxisSimulation()

  const riskLevel = Math.min(100, Math.max(5, (latest.driftRate * 30 + latest.spiralIndex * 150)))

  return (
    <article className="panel-card flex flex-col items-center justify-center border-white/60 bg-white/40 p-8">
      <div className="relative mb-6">
        {/* Progress Ring Background */}
        <svg className="h-40 w-40 -rotate-90 transform">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-slate-100"
          />
          {/* Progress Ring Foreground */}
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={440}
            strokeDashoffset={440 - (440 * riskLevel) / 100}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{ color: activeZone.color }}
          />
        </svg>

        {/* Inner Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-display text-4xl font-black text-slate-900 leading-none">
            {activeZone.id}
          </p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Zone
          </p>
        </div>
      </div>

      <div className="text-center">
        <h3 className="font-display text-xl font-bold text-slate-900">{activeZone.name}</h3>
        <p className="mt-1 text-xs font-medium text-slate-500 italic">
          {activeZone.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Risk Level</p>
            <p className="font-display text-lg font-bold text-slate-900">{riskLevel.toFixed(0)}%</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Time-to-Risk</p>
            <p className="font-display text-lg font-bold text-slate-900">~{timeToRisk}m</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
            Real-time Monitoring Active
          </p>
        </div>
      </div>
    </article>
  )
}
