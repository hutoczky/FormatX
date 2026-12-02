# R2509 — canonical control state coalescing

R2508 deployment and real WebGL archive tests passed. Lighthouse medians: desktop 92, mobile 91; mobile TBT 300.74ms and style/layout median 1528ms. No attribution of the entire measured cost to controls is established.

Audio observer compares final owner/state snapshots, suppresses no-op attribute notifications, uses existing health reconciliation for state changes and retains forced repair for owner changes. Additional reflected ready attributes and header style removals are idempotent. No shader, mesh, UI layout or visual quality settings changed. Regression: R2509 audio observer 2000 unchanged callbacks skipped; state and owner recovery routes PASS. Existing tests unchanged except added coverage. The complete reference-bootstrap test requires browser APIs missing from the isolated JS runner; CI must run it. No measured Lighthouse improvement claimed until CI.
