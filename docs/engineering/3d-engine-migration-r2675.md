# FormatX 3D engine migration — R2675

This is an engineering inventory, not a completion certificate.

| Component | Owner / source | Migration status | Acceptance still required |
|---|---|---|---|
| Permanent MAG | formatx-crystal-organism-r326.js | Native WebGL2; canonical permanent owner; R2700 keeps concealed warmup at zero submitted frames until the authored intro crossfade; R2720 owns a private VAO and R2722 exposes non-mutating live GPU allocation evidence through that VAO | Physical desktop GPU and UHD cadence |
| Cinematic archive | formatx-cinematic-archive-r1987.js | Registered pass in permanent MAG context; R2675 recovery rebind implemented | Actual context-loss/restore test, one pass, same native HTML |
| Intro | formatx-mag-birth-live-r533.js + formatx-mag-genesis-three-r1280.js | Separate Three.js film engine; R2700 grants it the sole visible-frame lease through DNA/embryo/assembly while the permanent owner may compile/upload without a competing RAF | R2712 private context loss routes to R649; R2718 opt-in borrowed-context ownership prototype; R2719 wires actual desktop browser gate into studio workflow and requires fresh proof pixels; actual shared context migration, real visual parity, full DNA/cell/titanium continuity |
| Intro fallback | formatx-mag-reference-film-r649.js | Legitimate Canvas2D fallback, not native 3D | Preserve accessibility and unavailable-GPU path |
| Legacy APEX + iframe + global shader patch | igloo-parity.js on-demand queue | Retired on canonical admission, R2672; legacy-only route retained | Verify actual on-demand activation never starts competing renderer |
| Interaction Genome | standalone interactive WebGL instrument | Separate user-activated instrument; R2709 suspends the native MAG frame lease while visible; R2711 creates its private WebGL2 context only on explicit open, deletes GPU resources, loses the context and restores Canvas2D standby on close, then creates a fresh context on reopen; context not consolidated | Real desktop/mobile close/reopen/context-loss proof and eventual shared-context decision |
| Mini MAG | mini assistant + canonical MAG handoff | Requires runtime ownership audit | Verify assistant open/close/recovery and no concurrent background context |

Release gates: real desktop/mobile browser; forward/reverse eight sources; visible and actionable native content; legal checkout and QR; real context loss and restoration; strict CSP; exact deployed revision on both domains; Lighthouse 100/100/100/100; physical native UHD 60 FPS and visual comparison. Do not equate simulation, source equality, or an accepted render request with measured device FPS.

R2674 candidate and local archive browser workflow passed; deployment exact revision convergence failed and live commerce was still on a nonconverged release. R2675 source fixtures pass, actual browser gate pending. Full migration remains open.

R2720: permanent MAG owns a dedicated WebGL2 VAO across upload, draw, disposal and failure paths. This isolates geometry state for future shared-context rendering; the existing archive and intro still retain their current presentation contracts. Physical/browser acceptance pending.

R2724: shared scene callbacks restore native framebuffer, viewport, color/depth masks, test/cull/blend state and native program at the pass boundary, including exceptions. A canonical browser fault injection gate verifies the state after a failed and a successful pass. No intro takeover yet.

R2725: the shared boundary now also resets vertex/index buffers, the active texture unit, 2D/cube texture bindings, blend equation/factors and winding/cull mode. The live browser fault injector contaminates and verifies these bindings on the canonical WebGL2 context. This completes the state-isolation prerequisite; the production intro still has not taken over the native canvas.

R2727 candidate: the native owner exposes a generation-bound, read-only shared WebGL2 scene context while retaining resize, scheduling, disposal and context-loss authority. A borrowed Three renderer now derives its camera from the owner's existing drawing buffer and cannot resize that buffer or alter its DPR. The desktop Genesis browser gate renders an actual Three birth frame through the canonical scene-pass registry, verifies fresh proof pixels, unchanged drawing-buffer dimensions, live native geometry and zero GL errors after teardown. This is the canonical-canvas prototype required before production intro takeover; the normal visitor intro remains on its private context until visual parity is measured.

R2728: correct the canonical-canvas browser gate to start the permanent owner using intro=0, retaining introframe only for real Three GPU readback, then load the exact same-origin canonical Three script. Require the owner to have painted and be unblocked, and verify exact context identity. Frozen cinematic proof intentionally does not complete the intro. Runtime unchanged; canonical shared rendering still requires CI confirmation.

R2729: R2728 browser logs reached the guest teardown assertion after passing exact context identity, fresh GPU frame, unchanged drawing-buffer dimensions and native geometry checks. The old assertion incorrectly required the entire shared registry to be empty. Check the guest lease's exact synchronous registration/removal delta, single disposal, duplicate release, and an actual subsequent native frame with zero GL errors and no guest draw. Preserve other owners including the archive. Eight extracted real-registry scenarios pass; full browser acceptance remains pending.

R2730: R2729 CI confirmed one canonical shared frame (47 lit grid samples, 588x493 unchanged, 15,000 native vertices, 7 streams, zero GL errors, one guest disposal and native resume). Borrowed Three now resets its own state cache and reapplies owner viewport before every frame, leaving private film cadence unchanged. Extend real shared-canvas proof to DNA, embryo, assembly and MAG with fresh pixel evidence per phase. Normal visitor intro takeover and multi-frame CI remain pending.

R2731: R2730 verified all four cinematic phases on the native canvas (62/218/39/46 lit samples, unchanged 588x493, zero GL errors). Add an explicit exclusive presentation lease which bypasses ordinary native and archive draws, restores the native GL boundary on release/fault, and rejects competing exclusive owners. The canonical browser proof now checks that regular scene passes are suspended and resume. Normal visitor intro and fullscreen parity still pending.

R2732: R2731 failed production candidate CSP and intro bootstrap URL parity. The native cache suffix replacement also matched an unrelated cinematic URL. Restore exact R2730 cinematic URLs and verify identical accepted inline scripts/styles and all static/Worker CSP policies, while retaining R2731 native exclusive scene runtime. Browser acceptance pending.
