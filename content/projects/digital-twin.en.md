---
title: "Xugong: Scheduling & Digital Twin System"
subtitle: "Orders, resources, schedules, and a 3D workshop on one simulation clock"
tag: "Digital twins / Flexible manufacturing / Course project"
summary: "A manufacturing course project combining resource modeling, rule-based and HGNN scheduling, logistics constraints, 3D simulation, and dynamic rescheduling."
---

## From a schedule to an observable process

Xugong is a comprehensive Data Structures and Algorithms course project for flexible manufacturing. A feasible schedule drives machine motion, material locations, Gantt charts, and replay through one shared simulation clock.

![Xugong 3D workshop and logistics screenshot](/images/digital-twin.webp)

## Implementation

- **Orders and resources:** arrivals, due dates, priorities, operation dependencies, candidate machines, maintenance, and shifts.
- **Feasible decoding:** operation lists, a minimum heap, machine calendars, and hash indices support candidate selection and time decoding, followed by independent constraint checks.
- **Algorithm comparison:** FCFS, SPT, EDD, and HGNN schedules. The HGNN component reuses published research code; project extensions include bounded windows, dual-GPU inference, dynamic constraint decoding, and feasibility checks.
- **Dynamic processes:** transport times enter the schedule. Maintenance and new orders trigger rescheduling while preserving started operations and in-transit destinations.
- **3D workshop:** lathes, machining centers, grinding and coordinate-measuring machines, a conveyor, pause, and replay.

## Technology

HTML, JavaScript, and Three.js power the browser. Python and PyTorch provide local services; SQLite stores projects, schedules, and versions.

## Validation and scope

The project materials document a scenario with 100 machines, 1,000 orders, and 10,000 operations. A single local measurement reports about 0.38 seconds for rule-based scheduling and checks, and about 64.6 seconds for HGNN inference including initial loading. These are different computation paths.

The current system provides schedule-driven 3D simulation and replay. Conveyor capacity, merge congestion, and live equipment integration remain future work. This practice motivates further research connecting physical processes, models, execution feedback, and decision optimization through digital twins.
