# R2521 — release CPU geometry ownership after native GPU upload

R2520 production and performance contracts passed; Lighthouse median desktop 91, mobile 89, mobile TBT 363.983ms. No confirmed end-to-end speed improvement. Native MAG long tasks remain 193–231ms on mobile.

After all seven existing WebGL bufferData uploads return, remove references to the original Float32Array streams. No upload order, GPU storage, topology, draw count, shader or rendering quality change. Context restore rebuilds geometry through the existing boot path. Eligible CPU payload per instance: 72 bytes per vertex, approximately 4.68 MiB for 68130 desktop vertices; 1.71 MiB for 24882 mobile vertices, 1.03 MiB for 15000 software vertices. Actual garbage collection timing and process RSS reduction are not measured.

Full living-core source regression executed before upload in isolated V8 with fs/path/assert shims over 14 source files plus frozen reference fixture: nine PASS log entries. Independent frozen R2514 reference: 10 profiles, 295932 vertices, 21307104 bit-identical bytes. Mock verifies seven exact transfers, metadata retained, interrupted upload does not clear references, and restoration path retained. Real browser and CI checks pending. Pixel parity with video not established.
