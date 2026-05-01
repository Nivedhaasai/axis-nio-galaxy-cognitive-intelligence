import { useState } from 'react'
import { AgentPipelinePanel } from '../components/AgentPipelinePanel'
import { ValidationMetricsPanel } from '../components/ValidationMetricsPanel'
import { useAxisSimulation } from '../context/AxisSimulationContext'
import { EVIDENCE_EXPORT_TEMPLATE } from '../data/axisData'

const evidenceRows = [
  {
    artifact: 'Recording 01',
    desc: 'Signal spike to Zone 3 with classifier, SHAP, intervention, Accept click',
    method: 'Screen recording + timestamped UI state',
  },
  {
    artifact: 'Recording 02',
    desc: 'Feedback loop adaptation and suppression behavior demonstration',
    method: 'Screen recording + memory state snapshots',
  },
  {
    artifact: 'Screenshot Pack',
    desc: 'Zone 1, 3, 5 states + privacy dashboard + intervention evidence',
    method: 'Annotated image bundle',
  },
  {
    artifact: 'Diary Study CSV',
    desc: 'Baseline week vs AXIS week zone agreement and migration logs',
    method: 'Raw CSV + participant IDs + timestamps',
  },
  {
    artifact: 'Survey CSV',
    desc: 'Willingness to pay, empathy quality, trust and privacy confidence',
    method: 'Raw export + summary table',
  },
]

export function ValidationPage() {
  const { mode, zoneId, latest, memoryAction } = useAxisSimulation()
  const [evidenceLog, setEvidenceLog] = useState([])

  const stamp = new Date().toISOString()

  const captureEvidence = (event) => {
    const entry = {
      timestamp_iso: new Date().toISOString(),
      mode,
      zone: zoneId,
      drift_rate: latest.driftRate.toFixed(2),
      spiral_index: latest.spiralIndex.toFixed(2),
      memory_action: memoryAction,
      event,
    }
    setEvidenceLog((prev) => [entry, ...prev].slice(0, 8))
  }

  const exportEvidence = () => {
    const header = 'timestamp_iso,mode,zone,drift_rate,spiral_index,memory_action,event'
    const rows = evidenceLog.map(
      (entry) =>
        `${entry.timestamp_iso},${entry.mode},${entry.zone},${entry.drift_rate},${entry.spiral_index},${entry.memory_action},${entry.event}`,
    )
    const csv = [header, ...rows, ...EVIDENCE_EXPORT_TEMPLATE.slice(1)].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'axis_prototype_evidence.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <main className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
        <ValidationMetricsPanel />

        <article className="panel-card">
          <h2 className="panel-title">PS-05 Evidence Readiness</h2>
          <p className="panel-subtitle">
            Submission focus: verifiable baseline-vs-prototype validation with raw evidence and measurable methods.
          </p>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-[0.1em] text-slate-500">
                  <th className="py-2 pr-3">Artifact</th>
                  <th className="py-2 pr-3">What It Proves</th>
                  <th className="py-2">Measurement Method</th>
                </tr>
              </thead>
              <tbody>
                {evidenceRows.map((row) => (
                  <tr key={row.artifact} className="border-b border-slate-100 align-top">
                    <td className="py-2 pr-3 font-semibold text-slate-700">{row.artifact}</td>
                    <td className="py-2 pr-3 text-slate-600">{row.desc}</td>
                    <td className="py-2 text-slate-600">{row.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="panel-card">
          <h2 className="panel-title">Evidence Console</h2>
          <p className="panel-subtitle">
            Capture timestamped raw entries during recording and export CSV for submission proof.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => captureEvidence('manual_snapshot')}
              className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white"
            >
              Capture Snapshot
            </button>
            <button
              type="button"
              onClick={() => captureEvidence('screen_recording_marker')}
              className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white"
            >
              Mark Recording Point
            </button>
            <button
              type="button"
              onClick={exportEvidence}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-slate-700"
            >
              Export Evidence CSV
            </button>
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Current state marker: {stamp} | mode={mode} | zone={zoneId} | DR={latest.driftRate.toFixed(2)} | SI={latest.spiralIndex.toFixed(2)}
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 uppercase tracking-[0.1em] text-slate-500">
                  <th className="py-2 pr-2">Timestamp</th>
                  <th className="py-2 pr-2">Mode</th>
                  <th className="py-2 pr-2">Zone</th>
                  <th className="py-2 pr-2">DR</th>
                  <th className="py-2 pr-2">SI</th>
                  <th className="py-2 pr-2">Action</th>
                  <th className="py-2">Event</th>
                </tr>
              </thead>
              <tbody>
                {evidenceLog.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-3 text-slate-500">
                      No captured rows yet. Use Capture Snapshot during recording.
                    </td>
                  </tr>
                )}
                {evidenceLog.map((entry) => (
                  <tr key={`${entry.timestamp_iso}-${entry.event}`} className="border-b border-slate-100 text-slate-700">
                    <td className="py-2 pr-2">{entry.timestamp_iso}</td>
                    <td className="py-2 pr-2">{entry.mode}</td>
                    <td className="py-2 pr-2">{entry.zone}</td>
                    <td className="py-2 pr-2">{entry.drift_rate}</td>
                    <td className="py-2 pr-2">{entry.spiral_index}</td>
                    <td className="py-2 pr-2">{entry.memory_action}</td>
                    <td className="py-2">{entry.event}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </main>

      <AgentPipelinePanel />
    </div>
  )
}
