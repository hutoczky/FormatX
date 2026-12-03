# R2518 — scalar native MAG triangle emission

R2517 preserved exact geometry while removing temporary face-normal vectors. The
native MAG triangle loop still emitted five fixed-width arrays through spread
iterators. Emit those position, normal and UV components as scalar arguments in
the same order. Topology, tessellation, material, camera, lifecycle and all
float32 streams remain unchanged.

The existing eight-profile oracle compares 19,147,104 bytes bit-for-bit against
the pre-R2516 emitter. A source gate also rejects spread iteration returning to
the hot triangle loop. A local 15-sample Node diagnostic on the R2516 base moved
desktop geometry-build median from 34.49 to 31.35 ms and p95 from 54.78 to
41.46 ms. This is not browser, GPU, FPS or Lighthouse evidence. Browser timing,
pixel parity and production behavior remain CI gates.
