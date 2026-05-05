import { useState } from 'react'
import { useAxisSimulation } from '../context/AxisSimulationContext'

export function PrivacyBadge() {
  const [showModal, setShowModal] = useState(false)
  const { clearAllData } = useAxisSimulation()

  return (
    <>
      <button 
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-2xl transition-transform hover:scale-105 active:scale-95"
      >
        <span className="text-emerald-400">🔒</span>
        100% On-device
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      </button>

      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-panelReveal">
          <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
                <span className="text-2xl">🛡️</span>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="rounded-full p-2 hover:bg-slate-100 transition-colors"
              >
                <svg className="h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <h3 className="font-display text-2xl font-bold text-slate-900">Privacy & Data Governance</h3>
            <p className="mt-4 text-sm font-medium text-slate-600 leading-relaxed">
              AXIS_NiO is engineered with a strict <strong>Zero-Cloud Policy</strong>. Your cognitive trajectory is computed entirely on-device using the Galaxy NPU.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <span className="mt-0.5 text-emerald-600 font-bold text-lg">✓</span>
                <div>
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-widest">No Raw Data Stored</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">Telemetry is converted to abstract vectors and discarded immediately.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <span className="mt-0.5 text-emerald-600 font-bold text-lg">✓</span>
                <div>
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-widest">Knox Vault Protected</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">Learned procedural memory policies are encrypted in Samsung Knox.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button 
                onClick={() => {
                  clearAllData()
                  setShowModal(false)
                }}
                className="flex-1 rounded-xl border border-rose-100 bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-rose-600 hover:bg-rose-50 transition-colors"
              >
                Wipe All Axis Data
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
