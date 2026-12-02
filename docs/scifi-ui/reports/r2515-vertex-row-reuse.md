# R2515 — exact native MAG vertex row reuse

R2514 production, archive WebGL and web performance contracts passed; Lighthouse median desktop 91, mobile 84, mobile TBT 506.914ms. Native MAG long tasks were 168–251ms; attribution does not establish that mesh construction accounts for all of that time.

Reuse two analytical latitude rows rather than recomputing four vertices per cell. Keep seam endpoints distinct, triangle order, normals, topology, tessellation, all seven float32 streams and visual settings unchanged. For 72×144, body vertex calls fall from 41472 to 10585 (74.48%); for 28×56 from 6272 to 1653 (73.64%). Isolated exact baseline comparison: 8 device/audit profiles, 265932 emitted vertices, 19147104 bytes bit-identical. Cache delivery updated along the existing canonical loader chain and Worker. New regression added to existing source suite. No browser timing or pixel-match claim before CI.
