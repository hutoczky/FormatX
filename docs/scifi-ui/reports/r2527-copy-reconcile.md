# R2527 — idempotent Mini MAG language reconciliation

R2526 production, both-domain and web performance contracts passed; its archive WebGL and Lighthouse runs were not complete at start of this change.

Mini MAG languagechange and pageshow events previously rewrote the whole label set regardless of current value, including replacing existing text nodes. Compare actual DOM values before writing text, title, ARIA labels and the root language marker. Preserve bilingual text and correction of stale values; no language-event suppression, visual changes, mesh or audit-specific behavior. Actual extracted function tests in isolated V8 passed 2000 identical notifications, HU→EN→HU and stale text repair. Full browser CI and performance impact remain unverified.