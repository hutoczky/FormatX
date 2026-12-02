# R2507 — exact hologram geometry reuse

R2506 production deployment and both-domain checks passed. Its WebGL archive test passed, while Lighthouse failed: desktop median 91, mobile median 83, mobile median TBT 572.06ms. No causality between that result and hologram geometry is established.

R2507 adds a bounded per-renderer exact geometry cache: reuse the static 18-piece projector across moving phases; reuse hologram batches only for an identical position, phase and quality. Camera and opacity are still applied live; no rounding, visual simplification, extra draw calls or unbounded caches. Explicit disposal clears both cached objects.

Regression script extended with exact value parity, object identity, phase progression, quality and position changes, and cache reset. Existing tests are unchanged. Isolated JS execution: R2336 optical conduit geometry, centered strand and axis alignment: PASS 2001; R2494 bounded spatial energy wave: PASS 61206; R2497 paired physical DNA transfer: PASS 30603; R2498 physical hologram chamber: PASS 44220 segments; R2501 physical circular projector: PASS 72 parts; R2507 exact hologram cache parity: PASS 909 samples. Browser and production performance gains are not established; CI must remeasure. Pixel parity remains unverified.
