---
title: Smart grid control from micro-PMU data
date: 2025-11-01
meta: ["2025", "NJIT CEERI", "Mentor: Dr. Haim Grebel"]
note: Submitted to the Regeneron Science Talent Search. Python, NumPy, pandas, scikit-learn.
table:
  title: Results on the simulated grid
  rows:
    - { label: Generator volatility, value: 90% lower }
    - { label: Mechanical jerk, value: 93% lower }
    - { label: Mean dwell time, value: 24 to 241 timesteps }
---

I showed that a published discrete-energy control scheme is fragile: an 11% error in its transition probabilities raised generator volatility from 0.02 to 0.90. Then I built a Random Forest controller, trained on real micro-PMU data, that balances load between a generator and grid storage.
