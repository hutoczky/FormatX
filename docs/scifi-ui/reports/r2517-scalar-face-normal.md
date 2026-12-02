# R2517 — exact scalar face normals and browser boot stage evidence

R2516 production, both domains and archive WebGL passed. Lighthouse median desktop 92, mobile 93, mobile TBT 244.692ms versus 588.374ms R2515. Causality is unproven. Native MAG mobile long tasks remain 154–188ms; previous stage timings were not exported to CI logs.

Replace temporary edge and centroid vectors with scalar operations in the exact same arithmetic order; preserve winding, float32 streams and visual settings. Exact comparison: 8 profiles, 265932 vertices, 19147104 bytes bit-identical. Add browser regression logging of five existing boot stage timings with finite nonnegative value checks. These are CPU-side wall timings, not GPU completion times. No shader/mesh quality or audit gating changes. Actual browser timing and pixel parity remain unverified pending CI.
