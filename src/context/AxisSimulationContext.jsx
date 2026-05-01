import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  AGENTS,
  HISTORY_LENGTH,
  MAX_SECONDS,
  SIGNALS,
  ZONES,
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
  const [privacyExpanded, setPrivacyExpanded] = useState(true)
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

  const activeAgentIndex = useMemo(() => getAgentIndex(mode, second), [mode, second])
  const recordingCue = useMemo(() => getRecordingCue(second), [second])

  const interventionVisible = mode === 'axis' && second >= 30
  const classificationVisible = mode === 'axis' && second >= 30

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
