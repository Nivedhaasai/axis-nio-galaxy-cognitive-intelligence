import { AGENTS } from '../data/axisData'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function AgentPipelinePanel() {
  const { activeAgentIndex } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">Agent Pipeline Visualization</h2>
      <p className="panel-subtitle">Closed-loop adaptive empathy pipeline</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {AGENTS.map((agent, index) => {
          const active = index === activeAgentIndex
          return (
            <div key={agent} className="flex items-center gap-2">
              <div
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-blue-400 bg-blue-600 text-white shadow-[0_8px_24px_-14px_rgba(37,99,235,0.8)]'
                    : 'border-slate-300 bg-white text-slate-600'
                }`}
              >
                {agent}
              </div>
              {index < AGENTS.length - 1 && <span className="text-slate-400">-&gt;</span>}
            </div>
          )
        })}
      </div>
    </article>
  )
}
