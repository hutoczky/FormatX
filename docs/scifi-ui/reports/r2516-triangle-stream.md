# R2516 — exact triangle emission and boot stage timing

R2515 production, both domains and archive WebGL passed. Lighthouse median desktop 91, mobile 82, mobile TBT 588.374ms versus 506.914ms R2514. No speed gain is established; MAG long tasks remain 253–292ms.

Hoist unchanged material weights out of the three-vertex loop and remove per-triangle barycentric allocations, dead zero-overlap branches and per-vertex callback. Keep original winding, normal formulas, tessellation, all seven float32 streams and GPU state. Isolated exact baseline comparison: 8 profiles, 265932 vertices, 19147104 bytes bit-identical. Add one-shot phase measurements for shader submission/readiness, geometry build, buffer setup and first draw submission; these are CPU wall times, not GPU completion times. Existing loader cache chain updated. Full CI and actual browser gains remain unverified. Pixel parity is not established.
