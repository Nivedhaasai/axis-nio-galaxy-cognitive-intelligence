import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAxisSimulation } from '../context/AxisSimulationContext'

const navItems = [
  { to: '/', label: 'Live Dashboard' },
  { to: '/classification', label: 'Stress Intelligence' },
  { to: '/intervention', label: 'Empathy Engine' },
  { to: '/comparison', label: 'Baseline vs AXIS' },
  { to: '/validation', label: 'Validation Lab' },
  { to: '/architecture', label: 'System Architecture' },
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
          <p className="mb-1 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Galaxy Labs Prototype
          </p>
          <h1 className="font-display text-2xl font-semibold leading-tight md:text-3xl">
            AXIS_NiO - Trajectory-Aware Empathetic Intelligence for Galaxy Devices
          </h1>
          <p className="mt-2 max-w-5xl text-sm text-slate-600 md:text-base">
            Simulated Phase-1 prototype showing signal capture, Drift Rate + Spiral Index trajectory,
            stress-type classification, explainability, intervention, memory adaptation, privacy controls,
            and baseline-vs-prototype validation logic.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={startDemoScenario}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Start Demo Scenario
            </button>
            <button
              type="button"
              onClick={clearAllData}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300"
            >
              Delete all AXIS data
            </button>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              t = {second}s {demoRunning ? '(running)' : '(idle)'}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
              mode: {mode === 'axis' ? 'AXIS Active Week' : 'Baseline Week'}
            </span>
            <button
              type="button"
              onClick={() => setRecordingMode((current) => !current)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                recordingMode
                  ? 'border-fuchsia-300 bg-fuchsia-600 text-white'
                  : 'border-slate-300 bg-white text-slate-600'
              }`}
            >
              Recording Narrator: {recordingMode ? 'On' : 'Off'}
            </button>
          </div>

          {recordingMode && (
            <div className="narrator-card mt-4 rounded-2xl border border-fuchsia-200 bg-gradient-to-r from-fuchsia-50 to-blue-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-700">
                Recording Guide
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{recordingCue.headline}</p>
              <p className="mt-1 text-sm text-slate-600">{recordingCue.script}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Suggested page: {recordingCue.pageHint}
              </p>
            </div>
          )}
        </header>

        <nav className="mb-4 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  isActive
                    ? 'border-blue-400 bg-blue-600 text-white shadow-[0_8px_24px_-14px_rgba(37,99,235,0.8)]'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-blue-300'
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
    </div>
  )
}
