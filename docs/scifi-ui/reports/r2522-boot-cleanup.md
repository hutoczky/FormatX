# R2522 — idempotent native boot cleanup

R2521 production, domains, archive WebGL and web performance contracts passed. Lighthouse median desktop 90, mobile 86, mobile TBT 450.241ms. Browser archive geometry build 45.7ms desktop, 18.3ms mobile. These are isolated samples, not causal evidence of an overall speed gain.

Release the boot-owned media-query listener, compositor animation and stage on no-WebGL, shader startup failure, detached pending stage and normal destruction. Delete outstanding shader/program handles when detached during compilation or when the existing polling timeout expires. Transfer successful program ownership to the normal renderer. No change to geometry, shader source, quality policy or audit gates. Isolated actual cleanup closure tests passed, including repeated disposal. Full CI and pixel parity remain unverified. This addresses resource lifecycle rather than claiming faster successful startup.
