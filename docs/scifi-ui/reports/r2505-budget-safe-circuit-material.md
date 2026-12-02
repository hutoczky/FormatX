# R2505 — reference material budget repair

R2504 production run 46876610232 failed on the existing room mesh budget assertion. R2505 replaces the extra floor solids with derivative-antialiased object-space shader inlays and ceiling lights on the original mesh. The existing scattering coefficient and geometry contract are preserved. No regression thresholds were changed.

- Room geometry: 2376 triangles (original exact contract).
- JavaScript parser: PASS.
- Existing reactor regression script: 43 PASS log entries in isolated JavaScript execution using fetched production sources and read-only fs/assert shims. This is not a full Node/CI/browser run.
- Existing native geometry, scroll behavior, CSP and quality governor remain in place.
- Browser/GLSL compilation, pixel parity and deployment must be verified by production CI; not claimed here.
