import { useState } from 'react'
import { useAxisSimulation } from '../context/AxisSimulationContext'
import { clamp } from '../data/axisData'

export function CognitiveStateBanner() {
  const { activeZone, latest, predictedZone, timeToRisk, stressType, topDrivers } = useAxisSimulation()
  const [expanded, setExpanded] = useState(true)

  const drTrend = latest.driftRate > 1.2 ? '↑' : latest.driftRate < 0.6 ? '↓' : '→'
  const siTrend = latest.spiralIndex > 0.15 ? '↑' : latest.spiralIndex < 0.08 ? '↓' : '→'

  return (
    <div 
      className="relative mb-6 overflow-hidden transition-all duration-500 ease-in-out border border-white/20 shadow-2xl backdrop-blur-xl"
      style={{ 
        background: `linear-gradient(135deg, ${activeZone.color}22 0%, ${activeZone.color}44 100%)`,
        borderRadius: '1.5rem'
      }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div 
              className="h-4 w-4 rounded-full animate-pulse"
              style={{ backgroundColor: activeZone.color }}
            />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Current State</p>
              <h2 className="font-display text-xl font-bold text-slate-900">{activeZone.name}</h2>
            </div>
          </div>

          <div className="hidden h-10 w-px bg-slate-300/50 md:block" />

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Drift Rate</p>
              <p className="font-display text-lg font-bold text-slate-900">
                {latest.driftRate.toFixed(2)} <span className="ml-1 text-sm font-medium text-slate-400">{drTrend}</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Spiral Index</p>
              <p className="font-display text-lg font-bold text-slate-900">
                {latest.spiralIndex.toFixed(2)} <span className="ml-1 text-sm font-medium text-slate-400">{siTrend}</span>
              </p>
            </div>
            <div className="hidden lg:block">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Prediction</p>
              <p className="font-display text-sm font-bold text-slate-900">
                {predictedZone.name} in ~{timeToRisk}m
              </p>
            </div>
            <div className="hidden lg:block">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Stress Type</p>
              <p className="font-display text-sm font-bold text-slate-900">
                {stressType ? stressType.label : 'None detected'}
              </p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setExpanded(!expanded)}
          className="rounded-full bg-white/50 p-2 hover:bg-white/80 transition-colors"
        >
          <svg className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {expanded && (
        <div className="border-t border-slate-300/30 px-6 py-4 animate-panelReveal">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex-1 min-w-[300px]">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">Primary Drivers (Explainability Engine)</p>
              <div className="flex gap-4">
                {topDrivers.map((driver) => (
                  <div key={driver.key} className="flex-1 rounded-xl bg-white/40 p-2 border border-white/60">
                    <p className="truncate text-[10px] font-bold text-slate-700">{driver.label}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-900">{latest[driver.key].toFixed(1)}</span>
                      <span className="text-[9px] font-bold text-blue-600">Impact: +{(driver.impact * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="rounded-xl bg-slate-900/5 px-4 py-2 text-right border border-slate-900/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Status</p>
              <p className="text-xs font-bold text-slate-800">100% On-Device Inference Active</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
