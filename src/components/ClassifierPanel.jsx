import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { STRESS_ATTRIBUTION } from '../data/axisData'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function ClassifierPanel() {
  const { classificationVisible, mode } = useAxisSimulation()

  return (
    <article className="panel-card">
      <h2 className="panel-title">Stress-Type Classification Agent</h2>

      {classificationVisible ? (
        <>
          <p className="mt-2 text-2xl font-semibold text-slate-900">Task Overload</p>
          <p className="mt-1 text-xs text-slate-500">
            Interpretable attribution per inference (simulated SHAP output)
          </p>

          <div className="mt-3 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STRESS_ATTRIBUTION} layout="vertical" margin={{ left: 8, right: 8 }}>
                <XAxis type="number" domain={[0, 0.5]} hide />
                <YAxis dataKey="name" type="category" width={132} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => `+${Number(value).toFixed(2)}`} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {STRESS_ATTRIBUTION.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.value > 0.3 ? '#2563eb' : entry.value > 0.15 ? '#f97316' : '#7c3aed'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-5 text-sm text-slate-600">
          {mode === 'baseline'
            ? 'Baseline Week mode: classifier disabled.'
            : 'Classifier will trigger at 30 seconds.'}
        </div>
      )}
    </article>
  )
}
