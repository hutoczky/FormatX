# R2510 — canonical header ownership

R2509 production and WebGL passed. Lighthouse medians: desktop 91, mobile 91; mobile TBT 277.98 ms, desktop LCP 1823.74 ms. Mobile style/layout median 1582.52 ms. The scores still fail the quality gate.

The compatibility runtime previously wrote a different MAG accessibility label from r268 and selected the first topbar even if a branded owner was elsewhere. R2510 aligns owner priority and labels, suppresses repeated keyboard-modality attribute writes, preserves native controls, and adds a regression test covering four header selection cases and 6000 label reconciliations. No 3D geometry or visual quality setting is changed. Existing reactor source test: 44 PASS entries under isolated JS with read-only fs/assert shims. This does not substitute for production CI. Lighthouse gains and pixel parity remain unverified.
