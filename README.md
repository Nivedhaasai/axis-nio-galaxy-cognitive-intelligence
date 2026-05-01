# AXIS_NiO - Trajectory-Aware Empathetic Intelligence for Samsung Galaxy Devices

AXIS_NiO is an on-device cognitive-trajectory intelligence layer designed to transform Samsung Galaxy devices from reactive assistants into proactive empathetic companions.

Instead of detecting stress after it occurs, AXIS predicts the direction and speed of cognitive overload using Drift Rate and Spiral Index derived from passive multimodal telemetry across the Galaxy ecosystem.

This repository contains a Phase-1 interactive prototype demonstrating the full inference pipeline from signal sensing to adaptive intervention delivery.

---

# Why AXIS_NiO Exists

Gen Z users interact with dozens of apps, devices, and decisions per hour. Current assistants:

track activity
measure physiology
automate environments

but do not model cognitive trajectory.

AXIS introduces a missing intelligence layer:

a unified system that understands how mental load evolves over time and intervenes before overload becomes visible.

---

# Core Idea: Cognitive Trajectory Modeling

Traditional wellness systems estimate stress at a single moment.

AXIS models:

how fast cognitive load is changing
where it is heading
why it is increasing
when intervention should occur

using two trajectory signals:

Drift Rate (DR)
Deviation from a user’s personal baseline cognitive load

Spiral Index (SI)
Acceleration of that deviation over time

Together they enable early detection of overload escalation.

---

# System Overview

AXIS operates as a structured on-device agent pipeline:

Passive Telemetry Signals
→ Feature Engineering
→ Trajectory Estimation
→ Stress-Type Classification
→ Explainability Layer
→ Empathy Engine
→ Cross-Device Delivery
→ Procedural Memory Update

This transforms behavioral sensing into adaptive empathetic assistance.

---

# Passive Signal Sources (Galaxy-Native)

AXIS uses multimodal telemetry already available inside Samsung devices:

App fragmentation (UsageStatsManager)
Typing velocity drift
Notification response latency
Session depth reduction
HRV deviation (Galaxy Watch)
Calendar compression patterns
Digital withdrawal indicators
Cross-task interruption frequency
Ambient SmartThings context
Vocal tone emotional valence (prosodic features)

No content-level data is collected.

Only statistical aggregates are used.

---

# Stress-Type Classification

AXIS predicts why overload occurs using interpretable classification:

Task Overload
Decision Fatigue
Social Overload
Temporal Compression

Each prediction includes SHAP-based attribution showing which signals contributed to the inference.

This ensures transparent intervention logic.

---

# Cognitive Zones

AXIS maps the user’s day into six trajectory states:

Zone 0 — Passive disengagement
Zone 1 — Stable baseline
Zone 2 — Rising load
Zone 3 — Escalation risk
Zone 4 — Overload spiral
Zone 5 — Withdrawal risk

Interventions are triggered based on trajectory direction rather than static thresholds.

---

# Empathy Engine

The AXIS empathy engine generates short adaptive responses using:

trajectory zone
stress type
procedural memory
emotional valence
time context

Responses are constrained by a safety policy:

no manipulation
no surveillance framing
no productivity pressure during overload
no unsafe suggestions

Inference runs entirely on-device using a lightweight SLM architecture.

---

# Procedural Memory Personalization

AXIS continuously adapts without retraining models.

Each intervention updates preference memory:

Accept → reinforce tone policy
Ignore → adjust timing window
Decline → suppress intervention class

Memory is stored securely inside Knox Vault.

---

# Cross-Device Intervention Layer

AXIS coordinates responses across Galaxy surfaces:

Galaxy Watch
Now Bar (Phone)
DeX / Laptop
Galaxy Buds
SmartThings environment

All devices share a unified cognitive state.

This enables seamless ecosystem-level assistance instead of isolated notifications.

---

# Privacy-First Architecture

AXIS is designed as a fully on-device intelligence layer.

Stored:

trajectory baselines
preference policies
signal aggregates

Never stored:

raw audio
message content
app content
precise GPS coordinates

All personalization is secured inside Knox Vault.

No cloud inference required.

---

# Prototype Scope (This Repository)

This repository contains a frontend simulation demonstrating:

passive signal streaming
trajectory estimation (Drift Rate + Spiral Index)
zone transitions
stress-type classification
SHAP-style explainability
intervention generation
procedural memory updates
baseline vs AXIS comparison mode
validation metrics visualization

The prototype replicates the intended runtime pipeline without requiring live device telemetry.

---

# Baseline vs AXIS Demonstration Logic

Two execution modes are provided:

Baseline Mode

signals increase
no classification
no trajectory detection
no intervention

AXIS Mode

trajectory detected early
stress type inferred
intervention triggered
memory updated

This demonstrates measurable improvement across simulated cognitive-load scenarios.

---

# Evaluation Framework

Prototype validation follows within-subject comparison methodology:

Baseline week (no AXIS)
AXIS week (intervention enabled)

Metrics:

Zone prediction agreement
Intervention acceptance rate
NASA-TLX workload reduction
Task completion improvement
AI autonomy relevance score

This matches EnnovateX Phase-1 credibility requirements.

---

# Model Stack (Planned Deployment)

Trajectory Estimator (custom lightweight model)
XGBoost stress classifier
SpeechBrain prosodic encoder
Phi-3 Mini empathy generator
SHAP explainability layer

All models selected for edge deployment compatibility.

---

# Edge Execution Strategy

AXIS runs locally on Galaxy hardware:

trajectory updates every 15 minutes
classification <5 ms latency
prosodic inference event-triggered
SLM invoked only during escalation windows

Designed for battery-aware scheduling.

---

# Samsung Ecosystem Alignment

AXIS integrates directly with:

UsageStatsManager
Samsung Health SDK
Galaxy Watch telemetry
SmartThings API
CalendarContract
AudioRecord API
Knox Vault
Galaxy NPU inference stack

No proprietary cloud services required.

---

# Planned Dataset Contribution

AXIS introduces:

AXIS-Trajectory-Lite

an open dataset aligned with UsageStatsManager telemetry schema containing:

zone transitions
stress-type labels
intervention outcomes
baseline drift vectors

Designed to bridge academic sensing datasets and deployable mobile telemetry systems.

---

# Future Roadmap

Phase 1

trajectory inference dashboard
baseline comparison validation
intervention simulation pipeline

Phase 2

live telemetry integration
Galaxy Watch HRV fusion
Now Bar intervention deployment

Phase 3

Personal Data Engine extension layer
longitudinal trajectory modeling
adaptive scheduling policies

Phase 4

Samsung Health preventive analytics integration
Xealth-connected care readiness

---

# Vision

AXIS_NiO introduces the first trajectory-aware cognitive intelligence layer designed for everyday life on Galaxy devices.

It transforms assistants from reacting to activity into understanding mental-state change in real time.

AXIS predicts. Protects. Empowers.
