# Production source preservation

The automatic production source is ax4u/ax4u-books main. A main-only release omitted the approved private Ijak and studio/video overlays. The production build now runs scripts/verify-production-preservation.cjs first and fails closed if the complete approved payload is absent. A main checkout without the private artwork is intentionally not a deployable release.

Canonical private release: /home/hermes/.hermes/profiles/devarchitect/workspaces/ijak-operations/pastoral/site
Release controller/evidence: /home/hermes/.hermes/profiles/devarchitect/workspaces/ijak-operations/pastoral
Current result: /home/hermes/.hermes/profiles/sejongchief/workspace/ijak-publication-event/pastoral-recovery-result.json
Release owner: devarchitect; coordination/handoff owner: sejongchief. Subsequent main map commits are attributed to BuilderGarlic by Git/Vercel metadata; the originating local checkout is not established.

Before each production deploy/promote:
1. Read the current gobibi.art exact deployment, all aliases, gitSource or provider file hashes, and current main. Reconcile newer changes before promotion. Never deploy the old baseline SHA alone.
2. Integrate only the new approved delta into the private complete source; preserve current studio/video/auth/payment, central theater, original files, catalog and withdrawn-content protections. Approval 1576382082849054841 remains valid: do not set studioEnabled=false or roll environment settings back.
3. Run the preservation check, existing exhibition verifier, tests, and migration-free build: node scripts/verify-production-preservation.cjs && npm run verify:exhibition-assets && npm run build:exhibition. Never use the migration-bearing npm run build for a UI release.
4. Compare the official CLI dry payload to exact baseline plus reviewed delta; exclude originals, secrets, environment files and school-ground.webp. Verify READY and source hashes before promotion; re-read aliases and environment metadata immediately before promote. Serialize using the canonical release lock; stop/reintegrate on unrelated concurrent changes.
5. Verify public listing -> Ijak event -> Osaka, 24 ordered page bytes, six covers, three Heyzine links and desktop/mobile screenshots.

The manifest contains paths/hashes only. Do not push artwork/originals, the private release commit, or a private bundle to public Git. If an intentional change affects pinned files, review and update the manifest in the same approved change; do not remove checks. Retain generated image originals privately; only the compressed web copy is deployed, labeled AI illustration, not an actual school photograph.

Scope: the guard is in this actual main/build path and this private release. An external checkout deliberately omitting/overriding the build command can bypass it. No provider permission/policy, environment, billing, DB, auth or plan settings are changed. A source-only main push may produce an expected failed build until private overlays are integrated; it must never replace the current production alias with an incomplete payload.
