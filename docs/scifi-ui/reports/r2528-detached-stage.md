# R2528 — detached native visual initialization

R2527 production and web performance contracts passed; browser archive and Lighthouse still running at start. R2526 Lighthouse median desktop 93, mobile 97; TBT desktop 0ms, mobile 99.389ms. Remaining desktop performance gate 95 failed; mobile passed. No causal attribution.

Build and style the detached stage/canvas before inserting them. Request WebGL on the detached canvas and mount only on success; preserve WebGL2→WebGL1 fallback, birth opacity, reduced motion and successful compositor animation. No context failure transient stage or animation. The semantic fallback remains unchanged. No mesh, shader, resolution or audit-specific changes. Exact source regression blocks and five mocked actual setup scenarios executed in isolated V8: 12 PASS entries. R2527 Mini MAG test unchanged and not rerun here. Full browser CI, deployment, actual performance impact and video pixel parity remain unverified.
