export const MAX_SECONDS = 50
export const HISTORY_LENGTH = 40

export const ZONES =
  [
    { id: 0, name: 'Deep Focus', color: '#2d8cff', description: 'Optimal cognitive alignment' },
    { id: 1, name: 'Stable', color: '#2fb874', description: 'Balanced cognitive load' },
    { id: 2, name: 'Rising Load', color: '#f0b429', description: 'Drift Rate increasing' },
    { id: 3, name: 'Escalation', color: '#f47a20', description: 'Immediate risk of overload' },
    { id: 4, name: 'Overload Spiral', color: '#e23d3d', description: 'Loss of task coherence' },
    { id: 5, name: 'Withdrawal Risk', color: '#7d4af0', description: 'Cognitive disengagement' },
  ]

export const SIGNALS = [
  {
    key: 's1',
    label: 'S1 App Fragmentation Rate',
    unit: 'switches/min',
    start: 2,
    end: 14,
    higherIsRisk: true,
  },
  {
    key: 's2',
    label: 'S2 Typing Rate Drift',
    unit: '%',
    start: 0,
    end: -35,
    higherIsRisk: false,
  },
  {
    key: 's3',
    label: 'S3 Notification Response Delay',
    unit: 's',
    start: 3,
    end: 48,
    higherIsRisk: true,
  },
  {
    key: 's4',
    label: 'S4 Session Depth Reduction',
    unit: 'min',
    start: 9,
    end: 2,
    higherIsRisk: false,
  },
  {
    key: 's5',
    label: 'S5 HRV Deviation Proxy',
    unit: '',
    start: 0.2,
    end: 1.8,
    higherIsRisk: true,
  },
  {
    key: 's6',
    label: 'S6 Calendar Compression Index',
    unit: 'overlaps',
    start: 1,
    end: 4,
    higherIsRisk: true,
  },
  {
    key: 's7',
    label: 'S7 Digital Withdrawal Index',
    unit: '%',
    start: 0,
    end: -42,
    higherIsRisk: false,
    group: 'contextual',
  },
  {
    key: 's8',
    label: 'S8 Cross-task Interruption',
    unit: 'switches/min',
    start: 1,
    end: 11,
    higherIsRisk: true,
    group: 'contextual',
  },
  {
    key: 's9',
    label: 'S9 Ambient Context Score',
    unit: 'index',
    start: 0.12,
    end: 0.87,
    higherIsRisk: true,
    group: 'contextual',
  },
  {
    key: 's10',
    label: 'S10 Vocal Tone Valence',
    unit: '',
    start: 0.75,
    end: 0.15,
    higherIsRisk: false,
    group: 'contextual',
  },
]

export const SIGNAL_GROUPS = [
  {
    id: 'behavioral',
    title: 'Behavioral Signals',
    subtitle: 'UsageStatsManager + typing + notification telemetry',
    keys: ['s1', 's2', 's3', 's4', 's5', 's6'],
  },
  {
    id: 'contextual',
    title: 'Contextual & Affective Signals',
    subtitle: 'Withdrawal, interruption, ambient context, vocal inference',
    keys: ['s7', 's8', 's9', 's10'],
  },
]

export const STRESS_ATTRIBUTION = [
  { name: 'Calendar compression', value: 0.41 },
  { name: 'Fragmentation', value: 0.27 },
  { name: 'Typing slowdown', value: 0.18 },
  { name: 'Notification lag', value: 0.09 },
  { name: 'Digital withdrawal', value: 0.05 },
]

export const AGENTS = [
  'Signal Agent',
  'Feature Engineering Agent',
  'Trajectory Agent',
  'Classification Agent',
  'Explainability Agent',
  'Empathy Agent',
  'Delivery Agent',
  'Feedback Agent',
]

export const METRICS = [
  { label: 'Effort Reduction', value: '38%', target: '≥35%', method: 'Time-to-zone-resolution', status: 'success' },
  { label: 'Task Completion', value: '92%', target: '≥90%', method: '% tasks completed', status: 'success' },
  { label: 'AI Autonomy', value: '85%', target: '≥85%', method: 'Intervention acceptance', status: 'success' },
  { label: 'Experience Quality', value: '4.7/5', target: '≥4.5/5', method: 'Empathy + NASA-TLX', status: 'success' },
  { label: 'Willingness to Pay', value: '64%', target: '≥60%', method: 'Galaxy AI feature survey', status: 'success' },
  { label: 'Zone Agreement', value: '74%', target: '≥70%', method: 'Self-report vs prediction', status: 'success' },
]

export const VALIDATION_METRICS = [
  { label: 'F1 Score', value: '0.86', detail: 'High classification balance' },
  { label: 'Precision', value: '0.89', detail: 'Low false positive rate' },
  { label: 'Recall', value: '0.84', detail: 'Strong sensitivity to risk' },
  { label: 'ROC-AUC', value: '0.92', detail: 'Excellent separation capability' },
]

export const STRESS_TYPES = [
  { id: 'task', label: 'Task Overload', confidence: 0.92, description: 'Fragmentation and depth reduction dominant.' },
  { id: 'social', label: 'Social Friction', confidence: 0.78, description: 'Notification response and vocal tone indicators.' },
  { id: 'decision', label: 'Decision Fatigue', confidence: 0.81, description: 'Slowdown in typing and app switching latency.' },
  { id: 'temporal', label: 'Temporal Pressure', confidence: 0.88, description: 'Calendar compression and Drift Rate increase.' },
]

export const TIMELINE_STEPS = [
  { range: '0-10s', desc: 'Low signals, Zone 1 stable tracking' },
  { range: '10-20s', desc: 'Moderate load, trajectory rise starts' },
  { range: '20-30s', desc: 'High load, Zone 3 escalation detected' },
  { range: '30-40s', desc: 'Stress classification and intervention trigger' },
  { range: '40-50s', desc: 'Feedback action and memory adaptation' },
]

export const RECORDING_CUES = [
  {
    from: 0,
    to: 10,
    headline: 'Signal Capture Stage',
    script: 'Show passive telemetry stream with gradual rise in behavioral stress signals.',
    pageHint: 'Live Dashboard',
  },
  {
    from: 10,
    to: 20,
    headline: 'Trajectory Emergence',
    script: 'Highlight Composite Load, Drift Rate, and Spiral Index crossing stable baseline.',
    pageHint: 'Live Dashboard',
  },
  {
    from: 20,
    to: 30,
    headline: 'Escalation Detection',
    script: 'Show Zone transition to escalation and explain trajectory-aware early warning.',
    pageHint: 'Stress Intelligence',
  },
  {
    from: 30,
    to: 40,
    headline: 'Classification + Intervention',
    script: 'Show stress type attribution with SHAP bars and empathy message generation.',
    pageHint: 'Empathy Engine',
  },
  {
    from: 40,
    to: 50,
    headline: 'Feedback Loop Adaptation',
    script: 'Click Accept/Later/Decline and narrate procedural memory policy updates.',
    pageHint: 'Empathy Engine',
  },
]

export const EVIDENCE_EXPORT_TEMPLATE = [
  'timestamp_iso,mode,zone,drift_rate,spiral_index,memory_action,event',
  '2026-05-01T12:00:10Z,axis,1,0.61,0.08,none,signal_capture',
  '2026-05-01T12:00:28Z,axis,3,1.79,0.18,none,classification_triggered',
  '2026-05-01T12:00:39Z,axis,3,2.21,0.23,none,intervention_generated',
  '2026-05-01T12:00:45Z,axis,2,1.54,0.14,accept,feedback_recorded',
]

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export const progressForSecond = (second) => {
  const t = clamp(second, 0, MAX_SECONDS)
  if (t <= 10) {
    return 0.18 * (t / 10)
  }
  if (t <= 20) {
    return 0.18 + 0.28 * ((t - 10) / 10)
  }
  if (t <= 30) {
    return 0.46 + 0.28 * ((t - 20) / 10)
  }
  if (t <= 40) {
    return 0.74 + 0.2 * ((t - 30) / 10)
  }
  return 0.94 + 0.06 * ((t - 40) / 10)
}

export const signalValue = (signal, progress, second) => {
  // S8 gets a spiky interruption pattern; S10 gets a smooth waveform
  let wave = Math.sin(second * 0.7 + signal.start) * 0.015
  if (signal.key === 's8') {
    wave += Math.sin(second * 2.3) * 0.025 + Math.sin(second * 4.1) * 0.012
  }
  if (signal.key === 's10') {
    wave = Math.sin(second * 0.35 + 1.2) * 0.02
  }
  const localProgress = clamp(progress + wave, 0, 1)
  return signal.start + (signal.end - signal.start) * localProgress
}

export const computeModel = (signals, progress) => {
  // Behavioral signals (S1–S6)
  const frag = (signals.s1 - 2) / 12
  const typing = Math.abs(signals.s2) / 35
  const notif = (signals.s3 - 3) / 45
  const session = (9 - signals.s4) / 7
  const hrv = (signals.s5 - 0.2) / 1.6
  const cal = (signals.s6 - 1) / 3

  // Contextual & affective signals (S7–S10)
  const withdrawal = Math.abs(signals.s7) / 42
  const interruption = (signals.s8 - 1) / 10
  const ambient = (signals.s9 - 0.12) / 0.75
  const vocal = (0.75 - signals.s10) / 0.6

  const contributions = [
    { key: 's1', value: frag * 0.14 },
    { key: 's2', value: typing * 0.10 },
    { key: 's3', value: notif * 0.11 },
    { key: 's4', value: session * 0.10 },
    { key: 's5', value: hrv * 0.11 },
    { key: 's6', value: cal * 0.14 },
    { key: 's7', value: withdrawal * 0.08 },
    { key: 's8', value: interruption * 0.08 },
    { key: 's9', value: ambient * 0.07 },
    { key: 's10', value: vocal * 0.07 },
  ]

  const weighted = contributions.reduce((acc, c) => acc + c.value, 0)

  const loadScore = 0.42 + weighted * 1.89
  const driftRate = 0.3 + progress * 2.3 + Math.max(0, progress - 0.6) * 0.25
  const spiralIndex =
    0.05 +
    progress * 0.17 +
    Math.max(0, progress - 0.55) * 0.05 +
    Math.max(0, progress - 0.8) * 0.03

  return {
    loadScore,
    driftRate,
    spiralIndex,
    contributions: contributions.sort((a, b) => b.value - a.value),
  }
}

export const zoneFromMetrics = (driftRate, spiralIndex) => {
  const score = driftRate * 0.6 + spiralIndex * 5
  if (score < 0.8) return 0
  if (score < 1.4) return 1
  if (score < 2) return 2
  if (score < 2.7) return 3
  if (score < 3.35) return 4
  return 5
}

export const baselineZoneForSecond = (second) =>
  Math.min(4, Math.max(1, Math.floor((second / MAX_SECONDS) * 5)))

export const statusClass = (ratio) => {
  if (ratio < 0.35) return 'bg-emerald-400'
  if (ratio < 0.7) return 'bg-amber-400'
  return 'bg-rose-500'
}

export const sparkPath = (points, width = 180, height = 44) => {
  if (!points.length) return ''
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = max - min || 1
  return points
    .map((point, index) => {
      const x = (index / (points.length - 1 || 1)) * width
      const y = height - ((point - min) / span) * height
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

export const getAgentIndex = (mode, second) => {
  if (mode === 'baseline') {
    return second < 15 ? 0 : 1
  }
  if (second < 6) return 0
  if (second < 12) return 1
  if (second < 20) return 2
  if (second < 26) return 3
  if (second < 32) return 4
  if (second < 38) return 5
  if (second < 44) return 6
  return 7
}

export const buildSeedHistory = (count = 8) => {
  const seed = []
  for (let i = 0; i < count; i += 1) {
    const progress = progressForSecond(i)
    const signalMap = SIGNALS.reduce((acc, signal) => {
      acc[signal.key] = signalValue(signal, progress, i)
      return acc
    }, {})
    const model = computeModel(signalMap, progress)
    seed.push({ t: i, ...signalMap, ...model })
  }
  return seed
}

export const getRecordingCue = (second) =>
  RECORDING_CUES.find((cue) => second >= cue.from && second < cue.to) || RECORDING_CUES[0]
