# R2511 — eliminate retired control creation and physiological label churn

R2510 was deployed successfully; Lighthouse regressed (desktop median 91, mobile 79, mobile TBT 744.84 ms). The cause is not yet isolated. R2511 removes retired PAUSE markup from first-paint HTML and the r244 fallback; keeps r268 legacy cleanup, reduced-motion and lifecycle protection. Aligns the third MAG label writer with the existing canonical r244/r268 label and prevents repeated identical attributes. All readiness events remain intact because other modules rely on them. Cache-busts affected scripts. No shader/mesh/quality changes.

45 PASS entries from existing reactor source suite plus new regression using isolated JS and read-only fs/assert shims. New test covers first-frame markup, legacy removal guard, two locale transitions and 2000 unchanged syncs. Real browser/CI and visual parity remain unverified. Lighthouse gains not claimed.
