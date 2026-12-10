---
title: "FLIT: Decision-Equivalent Goal Beliefs"
subtitle: "Autonomous Flight under Partial Observability"
tag: "Autonomous flight / Partial observability / Decision-aware estimation"
summary: "Decision-equivalence supervision connects recursive motion estimation to a frozen navigation policy for closed-loop UAV navigation."
---

**Second author: Lexing Yang.** Research manuscript. Results are from Isaac Lab simulation.

## Research question

When goal-relative position is unavailable, displacement errors accumulate recursively and alter navigation inputs. Smaller geometric error need not imply a better flight decision: its action-level effect depends on the obstacle layout, vehicle state, and goal geometry.

FLIT (Fly Like It Thinks) studies estimates that preserve downstream policy decisions.

## Framework

![FLIT inference and decision-equivalence adaptation framework](/images/research/flit-overview.webp)

- A **Local Motion Belief Estimator (LMBE)** estimates planar displacement from onboard motion histories and recursively constructs a position estimate and goal belief.
- A **Reference Navigation Policy (RNP)** combines the goal belief with depth and onboard policy context to generate continuous flight commands.
- **Decision-Equivalence Attribution (DEA)** converts frozen-policy action-discrepancy gradients into detached weights on displacement errors.
- **Direct Decision-Equivalence Alignment (DDEA)** backpropagates action discrepancy through the recursive position chain.

The RNP stays fixed during estimator adaptation. Oracle-mean beliefs are training-only. Deployment uses the declared onboard attitude, velocity, altitude, and other observations, without ground-truth position, GPS, VIO, SLAM, or external odometry.

## Paired closed-loop evaluation

Five paired test seeds provide 320 episodes per method. Methods share scene initialization and noise realizations for each seed and environment slot; model selection uses separate validation seeds.

- **Geometry-only GEO: 45.31 ± 6.72%** Stable Success.
- **DEA: 53.12 ± 5.95%**, an improvement of **7.81 percentage points** over GEO.
- **DDEA: 55.00 ± 6.48%**, an improvement of **9.69 percentage points** over GEO.
- **Stable-E-SPL:** 0.393 for GEO, 0.471 for DEA, and 0.495 for DDEA.

Stable Success requires reaching the goal and maintaining specified height and velocity thresholds for one continuous second. Values are means and standard deviations over five seeds.

![Paired flight trajectories under identical scenes and noise](/images/research/flit-trajectories.webp)

This paired example shows GEO with lower trajectory error but a collision near the goal, while DEA and DDEA achieve Stable Success. It illustrates a possible mismatch between geometric accuracy and decision quality, not a universal ordering across scenes.

## Scope

The paper evaluates standard, dense-obstacle, higher-noise, and long-range conditions. Oracle Position still reaches 83.44% Stable Success in the standard setting, leaving substantial room for improvement. Claims are limited to the paper's simulation protocol.
