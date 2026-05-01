# AXIS_NiO Cognitive Trajectory Dashboard

Frontend-only interactive prototype for Samsung EnnovateX PS-5.

This version is intentionally structured as a multi-page product simulation (not a single-page demo) so judges can see complete system execution flow without backend dependencies.

This app demonstrates a credible Phase-1 pipeline:

Signal capture -> Trajectory modeling -> Zone detection -> Stress-type classification -> Explainability -> Empathetic intervention -> Feedback memory update -> Privacy transparency -> Baseline vs AXIS comparison -> Validation metrics

## Stack

- React + Vite
- Tailwind CSS
- Recharts
- React Router (multi-page flow)

## Multi-Page Execution Flow

- Live Dashboard: real-time S1-S6 signal stream, trajectory counters, zone ring
- Stress Intelligence: stress-type classification with SHAP-style attribution
- Empathy Engine: intervention generation + feedback response controls
- Baseline vs AXIS: within-subject comparison behavior on same timeline
- Validation Lab: evidence artifacts and measurable validation methods
- System Architecture: 7-layer deployable pipeline mapping

## Implemented Panels

- Passive Galaxy Telemetry Signals (S1-S6) with live simulated updates
- Cognitive Trajectory Engine with L(t), Drift Rate (DR), Spiral Index (SI)
- Zone Ring Visualization (Zone 0 to Zone 5)
- Stress-Type Classification Agent with SHAP-style attribution chart
- On-Device Empathy Engine with Accept / Later / Decline interactions
- Adaptive Preference Memory (Knox Vault simulated)
- Privacy-First Architecture panel with delete-data reset
- Baseline Week vs AXIS Active Week mode toggle
- Prototype Evaluation Metrics
- Agent Pipeline Visualization (8-stage closed loop)

## Demo Scenario Timeline

- 0-10s: Low signals, Zone 1 behavior
- 10-20s: Moderate signals, Zone 2 behavior
- 20-30s: High signals, Zone 3 behavior
- 30-40s: Classification and intervention trigger
- 40-50s: Feedback action and memory update

Use Start Demo Scenario in the header for recording-ready playback.

## Terminology Alignment

Final prototype terminology is aligned to your latest deck direction:

- Drift Rate (DR)
- Spiral Index (SI)

Legacy terms such as load velocity/load acceleration are not used in the current UI.

## Evaluation Emphasis

Prototype design follows PS-05 emphasis:

- credibility over absolute performance
- verifiable baseline vs prototype validation
- raw evidence readiness (recordings, screenshots, diary/survey CSV)

## Commands

- Install dependencies: npm install
- Run dev server: npm run dev
- Lint: npm run lint
- Build: npm run build
