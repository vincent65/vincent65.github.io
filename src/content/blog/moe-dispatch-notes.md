---
title: 'Notes from writing a mixture-of-experts dispatch kernel'
description: 'What I learned implementing gating, dispatch, and combine for an MoE layer in CUDA, and where the time actually went.'
date: 2026-12-18
tags: ['CUDA', 'ML Systems']
draft: true
---

> Draft. This post only shows up in `npm run dev`. Set `draft: false` to publish it.

## The setup

TODO: describe the MoE forward pass (gating, dispatch, expert MLPs, combine).

## Naive dispatch

TODO: why scattering tokens to experts one at a time is memory-bound.

## Sorting for coalesced access

TODO: the sorted-coalesced kernel and the benchmark numbers.

## What I'd do next

TODO.
