# Production preservation is mandatory

Read RELEASE-HANDOFF.md before any deployment. main alone lacks the private approved Ijak/studio/video overlays. Run node scripts/verify-production-preservation.cjs before builds; never remove/skip this guard or deploy a baseline alone. Canonical private release: /home/hermes/.hermes/profiles/devarchitect/workspaces/ijak-operations/pastoral/site. Integrate newer main changes there; do not push artwork/originals to public Git. Preserve latest approved video/studio/auth/payment and current environment settings.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
