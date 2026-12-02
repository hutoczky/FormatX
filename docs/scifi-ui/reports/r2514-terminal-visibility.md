# R2514 — Mini MAG collision safety and idempotence

R2513 production and WebGL passed. Lighthouse medians desktop 92, mobile 97; mobile TBT 0 ms median but first run 336.352 ms. The attribution shows Mini MAG long tasks 153–178 ms on mobile; this does not establish that all of those tasks are collision checks.

Correct terminal IntersectionObserver delta handling across resources/footer, skip collision checks when terminal visibility already hides the launcher, retain immediate recomputation on exit, deduplicate identical collision candidates within each five-point scan, and avoid unchanged dataset writes. No change to native geometry, hit-test sample locations or visual quality. Source syntax and isolated production safety-function regression passed. Actual browser latency, pixel parity and deployment require CI verification.
