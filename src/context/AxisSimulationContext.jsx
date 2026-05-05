import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  AGENTS,
  HISTORY_LENGTH,
  MAX_SECONDS,
  SIGNALS,
  ZONES,
  STRESS_TYPES,
  VALIDATION_METRICS,
  baselineZoneForSecond,
  buildSeedHistory,
  computeModel,
  getRecordingCue,
  getAgentIndex,
  progressForSecond,
  signalValue,
  zoneFromMetrics,
} from '../data/axisData'

const AxisSimulationContext = createContext(null)

export function AxisSimulationProvider({ children }) {
  const [mode, setMode] = useState('axis')
  const [recordingMode, setRecordingMode] = useState(true)
  const [demoRunning, setDemoRunning] = useState(false)
  const [second, setSecond] = useState(0)
  const [memoryAction, setMemoryAction] = useState('none')
  const [privacyExpanded, setPrivacyExpanded] = useState(false)
  const [history, setHistory] = useState(() => buildSeedHistory(16))

  useEffect(() => {
    if (!demoRunning) {
      return undefined
    }

    const timer = setInterval(() => {
      setSecond((prev) => {
        const next = prev + 1
        if (next > MAX_SECONDS) {
          setDemoRunning(false)
          return MAX_SECONDS
        }

        const progress = progressForSecond(next)
        const signalMap = SIGNALS.reduce((acc, signal) => {
          acc[signal.key] = signalValue(signal, progress, next)
          return acc
        }, {})
        const model = computeModel(signalMap, progress)

        setHistory((prevHistory) => {
          const updated = [...prevHistory, { t: next, ...signalMap, ...model }]
          return updated.slice(-HISTORY_LENGTH)
        })

        if (mode === 'axis' && next >= 40) {
          setMemoryAction((current) => (current === 'none' ? 'accept' : current))
        }

        return next
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [demoRunning, mode])

  const latest = history[history.length - 1]

  const axisZoneId = zoneFromMetrics(latest.driftRate, latest.spiralIndex)
  const baselineZoneId = baselineZoneForSecond(second)

  const zoneId = mode === 'baseline' ? baselineZoneId : axisZoneId
  const activeZone = ZONES[zoneId]

  // Prediction logic: project current drift/spiral into next 10s
  const predictedZoneId = Math.min(5, zoneId + (latest.driftRate > 1.5 ? 1 : 0))
  const predictedZone = ZONES[predictedZoneId]
  const timeToRisk = Math.max(2, Math.floor(25 - latest.driftRate * 8))

  const topDrivers = useMemo(() => {
    return latest.contributions.slice(0, 3).map(c => ({
      ...SIGNALS.find(s => s.key === c.key),
      impact: c.value
    }))
  }, [latest])

  const stressType = useMemo(() => {
    if (zoneId < 2) return null
    // Heuristic: map zones to stress types for simulation
    if (zoneId === 2) return STRESS_TYPES[0] // Task
    if (zoneId === 3) return STRESS_TYPES[3] // Temporal
    if (zoneId === 4) return STRESS_TYPES[2] // Decision
    return STRESS_TYPES[1] // Social/Withdrawal
  }, [zoneId])

  const activeAgentIndex = useMemo(() => getAgentIndex(mode, second), [mode, second])
  const recordingCue = useMemo(() => getRecordingCue(second), [second])

  const interventionVisible = mode === 'axis' && second >= 32
  const classificationVisible = mode === 'axis' && second >= 28

  const trajectoryHistory = history.map((item) => ({
    t: item.t,
    load: Number(item.loadScore.toFixed(2)),
    dr: Number(item.driftRate.toFixed(2)),
    si: Number(item.spiralIndex.toFixed(2)),
  }))

  const startDemoScenario = () => {
    setSecond(0)
    setMemoryAction('none')
    setDemoRunning(true)
    setHistory(buildSeedHistory(8))
  }

  const clearAllData = () => {
    setDemoRunning(false)
    setSecond(0)
    setMemoryAction('none')
    setHistory(buildSeedHistory(8))
  }

  const value = {
    mode,
    setMode,
    recordingMode,
    setRecordingMode,
    demoRunning,
    second,
    latest,
    history,
    trajectoryHistory,
    topDrivers,
    stressType,
    predictedZone,
    timeToRisk,
    memoryAction,
    setMemoryAction,
    privacyExpanded,
    setPrivacyExpanded,
    activeZone,
    zoneId,
    axisZoneId,
    baselineZoneId,
    activeAgentIndex,
    recordingCue,
    interventionVisible,
    classificationVisible,
    startDemoScenario,
    clearAllData,
    zones: ZONES,
    signals: SIGNALS,
    agents: AGENTS,
    validationMetrics: VALIDATION_METRICS,
  }

  return (
    <AxisSimulationContext.Provider value={value}>
      {children}
    </AxisSimulationContext.Provider>
  )
}

export function useAxisSimulation() {
  const ctx = useContext(AxisSimulationContext)
  if (!ctx) {
    throw new Error('useAxisSimulation must be used within AxisSimulationProvider')
  }
  return ctx
}
