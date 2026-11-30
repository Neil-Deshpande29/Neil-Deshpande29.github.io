---
title: Chain-of-thought arithmetic
date: 2026-11-29
meta: ["Nov 2026", "PyTorch", "Suggested by Prof. Pratik Chaudhari"]
links:
  - { label: Code, href: "https://github.com/Neil-Deshpande29/ChainOfThought-Arithmetic", primary: true }
---

Tests a Chaudhari group paper (ICML 2026) on how chain of thought splits a hard task into steps. I trained one small GPT on 3-digit addition in four answer formats. The fewer choices per step, the less data it needed.
