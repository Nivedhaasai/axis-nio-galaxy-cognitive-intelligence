import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAxisSimulation } from '../context/AxisSimulationContext'
import { PrivacyBadge } from './PrivacyBadge'

const navItems = [
  { to: '/', label: 'Live State' },
  { to: '/classification', label: 'Cognitive Insights' },
  { to: '/intervention', label: 'Support' },
  { to: '/comparison', label: 'Baseline vs AXIS' },
  { to: '/validation', label: 'Evidence' },
  { to: '/architecture', label: 'How It Works' },
]

export function AppShell() {
  const {
    demoRunning,
    second,
    startDemoScenario,
    clearAllData,
    mode,
    recordingMode,
    setRecordingMode,
    recordingCue,
  } = useAxisSimulation()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef6ff_0%,_#e6edf8_38%,_#dfe8f5_100%)] px-4 py-6 text-slate-800 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-5 rounded-3xl border border-white/60 bg-white/75 px-6 py-5 shadow-[0_24px_60px_-42px_rgba(24,66,146,0.65)] backdrop-blur">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1 min-w-[300px]">
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                Galaxy Labs Prototype
              </p>
              <h1 className="font-display text-2xl font-bold leading-tight md:text-3xl text-slate-900">
                AXIS_NiO <span className="font-medium text-slate-400">— Trajectory-Aware Intelligence</span>
              </h1>
              <p className="mt-2 max-w-5xl text-sm font-medium text-slate-600 md:text-base">
                Predicting cognitive overload via <span className="text-orange-600 font-bold">Drift Rate</span> + <span className="text-purple-600 font-bold">Spiral Index</span> before it manifests in behavior.
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={startDemoScenario}
                className="rounded-xl bg-slate-900 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-xl transition hover:bg-slate-800 active:scale-95"
              >
                ▶ Start Demo Scenario
              </button>
              <div className="flex gap-2">
                <span className="flex-1 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-blue-700 text-center">
                  t = {second}s
                </span>
                <span className={`flex-1 rounded-lg px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-center ${mode === 'axis' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                  {mode === 'axis' ? 'AXIS Active' : 'Baseline'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setRecordingMode((current) => !current)}
              className={`rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition ${
                recordingMode
                  ? 'border-fuchsia-300 bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-200'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-blue-300'
              }`}
            >
              Recording Narrator: {recordingMode ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={clearAllData}
              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
            >
              Clear System State
            </button>
          </div>

          {recordingMode && (
            <div className="narrator-card mt-5 rounded-2xl border border-fuchsia-100 bg-gradient-to-r from-fuchsia-50/50 to-blue-50/50 p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-500 animate-pulse" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-700">Recording Guide</p>
              </div>
              <p className="text-sm font-bold text-slate-800 leading-snug">{recordingCue.headline}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{recordingCue.script}</p>
              <div className="mt-2 inline-block rounded-md bg-blue-100 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-blue-700">
                Focus: {recordingCue.pageHint}
              </div>
            </div>
          )}
        </header>

        <nav className="mb-8 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-xl border px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xl'
                    : 'border-white/60 bg-white/40 text-slate-500 hover:border-blue-200 hover:bg-white/80'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div key={location.pathname} className="route-stage">
          <Outlet />
        </div>
      </div>
      <PrivacyBadge />
    </div>
  )
}
