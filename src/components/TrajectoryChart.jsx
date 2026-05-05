import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
  Area,
  AreaChart,
  ComposedChart
} from 'recharts'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function TrajectoryChart() {
  const { mode, latest, trajectoryHistory, activeZone, predictedZone, timeToRisk } = useAxisSimulation()

  return (
    <section className="panel-card !p-0 overflow-hidden bg-white/40 border-white/60">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Cognitive Trajectory Engine</h2>
            <p className="text-sm font-medium text-slate-500">Predictive Drift Rate tracking based on user-specific 7-day baseline</p>
          </div>
          <div className="rounded-2xl bg-slate-900 px-4 py-2 text-right text-white shadow-xl">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Projected Risk</p>
            <p className="font-display text-sm font-bold">
              {predictedZone.name} in ~{timeToRisk}m
            </p>
          </div>
        </div>
      </div>

      <div className="relative h-[320px] w-full p-4">
        {mode === 'baseline' ? (
          <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 text-slate-500">
            <p className="font-medium">Baseline Calibration in Progress...</p>
          </div>
        ) : (
          <>
            <div className="absolute left-10 top-8 z-10 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-600" />
                <span className="text-xs font-bold text-slate-700">L(t) Load</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-orange-500" />
                <span className="text-xs font-bold text-slate-700">Drift Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-purple-600" />
                <span className="text-xs font-bold text-slate-700">Spiral Index</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trajectoryHistory} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="t" 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }} 
                  axisLine={false} 
                  tickLine={false}
                  label={{ value: 'Simulation Time (s)', position: 'insideBottom', offset: -10, fontSize: 10, fontWeight: 700, fill: '#cbd5e1' }}
                />
                <YAxis 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Area type="monotone" dataKey="load" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorLoad)" />
                <Line type="monotone" dataKey="dr" stroke="#f97316" strokeWidth={2.5} dot={false} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="si" stroke="#7c3aed" strokeWidth={2.5} dot={false} />
                <ReferenceLine x={latest.t} stroke="#e2e8f0" strokeWidth={2} label={{ position: 'top', value: 'NOW', fontSize: 10, fontWeight: 800, fill: '#64748b' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </>
        )}
      </div>

      <div className="grid grid-cols-3 divide-x divide-slate-100 bg-slate-50/50 p-4 border-t border-slate-100">
        <div className="px-4 py-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Avg. Drift Rate</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-slate-900">{latest.driftRate.toFixed(2)}</span>
            <span className="text-xs font-bold text-orange-600">Drift Rate</span>
          </div>
        </div>
        <div className="px-4 py-2 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Spiral Index</p>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-xl font-bold text-slate-900">{latest.spiralIndex.toFixed(2)}</span>
            <span className="text-xs font-bold text-purple-600">Spiral Index</span>
          </div>
        </div>
        <div className="px-4 py-2 text-right">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Load Score L(t)</p>
          <div className="flex items-baseline justify-end gap-2">
            <span className="text-xl font-bold text-slate-900">{latest.loadScore.toFixed(2)}</span>
            <span className="text-xs font-bold text-blue-600">Cognitive Load</span>
          </div>
        </div>
      </div>
    </section>
  )
}
