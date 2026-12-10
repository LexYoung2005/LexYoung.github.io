---
title: "YAW: Predictive Reward Composition"
subtitle: "Task-Advantage Alignment for Wheel-Legged Locomotion"
tag: "Reinforcement learning / Wheel-legged robotics / Reward design"
summary: "Bounded, mean-one reward composition and task-advantage meta-training for stable control of a two-wheel, six-action robot in Isaac Lab."
---

**First author: Lexing Yang.** Research manuscript. Experiments are conducted in Isaac Lab simulation.

## Research question

Wheel-legged locomotion requires command tracking, balance, reliable contact, and smooth actuation. A fixed reward compromise can become poorly conditioned as the policy and terrain distribution change.

YAW (You Always Walk) preserves a physically meaningful reward basis, learns its composition, and evaluates the resulting policy update against an immutable task objective.

![YAW robot, terrain types, and six-action control interface](/images/research/yaw-robot.webp)

## Method

![YAW framework: predictive features, Composer, and task-advantage meta-training](/images/research/yaw-overview.webp)

1. **Predictive representation.** A separate feature model summarizes depth, state, action, and future information. Its latent is detached before entering the Composer.
2. **Bounded composition.** The 22 atomic rewards form five groups: stability, contact/slip, linear motion, yaw, and regularization. Per-sample weights lie in $[0.6, 1.4]$ and have mean exactly one.
3. **Task-advantage alignment.** Even-indexed environments construct a differentiable virtual PPO update. Odd-indexed environments score that actor with fixed task advantages, propagating the meta-gradient into the Composer.
4. **Deployment.** The Composer, outer critic, and virtual update are training-only. Deployment retains the conventional actor and its required prediction modules.

## Evaluation

Six reward methods are trained for 1,500 PPO iterations across three training seeds. One checkpoint per method is selected by training task reward and evaluated on three fresh seeds.

- **Episode length: 2,839 ± 31 steps**, the longest among the six methods.
- **Termination rate: $(1.31 \pm 0.03)\times 10^{-4}$**, the lowest among the six methods.
- **Action saturation: 0.0045 ± 0.0002**, the lowest among the six methods.
- **Fixed task reward: 1.5660 ± 0.0071**, within approximately 0.64% of the best static control.

The evidence supports stability and control quality. YAW does not lead every tracking metric; linear tracking and planar-position error remain limitations. Reported standard deviations describe evaluation-seed variation, not all training-seed uncertainty. Hardware transfer has not been validated.

## Code and reproducibility

[GitHub: code and experiment data](https://github.com/LexYoung2005/yaw_bot)

The repository includes robot assets, six methods, training and evaluation entry points, a paper-to-code map, submitted training curves, and independent evaluation data.

```bash
python scripts/reproduce.py train --dry-run
python scripts/reproduce.py plot
```

The first command prints the training protocol. Plotting the included submitted data requires no checkpoints; training requires a compatible Isaac Lab environment.
