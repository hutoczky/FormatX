# R2512 — actionable Lighthouse attribution

R2511 production, domain and native WebGL checks passed. Lighthouse median desktop 91, mobile 80; mobile TBT 662.626ms, style/layout median 2065ms. The aggregate data do not establish which scripts or styles cause the long tasks.

Extend the existing CI report with measured script bootup costs, long task timings and late document/script/stylesheet requests. Missing audits and unattributed URLs are explicitly reported rather than guessed. Top 20 bounded entries per category; existing metrics and gate thresholds unchanged. Source syntax and synthetic attribution regression PASS. No production visual changes, no claimed speed improvement. Real Lighthouse report and pixel parity remain unverified.
