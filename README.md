# CyberShield Initiative — CUB Cyber Sentinels
Six interactive cybersecurity frontend demos for AETHERMIND 2026. Next.js App Router, React, TypeScript and responsive CSS.

## Run
`npm install` then `npm run dev`. Open http://localhost:3000. `npm run build` before publishing. Import this GitHub repository into Vercel as a Next.js project; no environment variables required for the demo.

## Demo tour
- Overview: six modules, shared workspace and navigation.
- CyberShield AI: message/URL scan, bilingual risk explanations, private demo report.
- SafeCampus AI: fictional case intake, human priority, triage, consent-based simulated referral and closure.
- SME CyberGuard: weighted controls questionnaire, coverage, gap report and remediation checklist.
- FraudLens AI: synthetic transaction risk rules and analyst disposition.
- SecureHealth AI: fictional access events, policy signals and privacy officer disposition.
- TrustCart AI: listing risk checks and private fictional report.
- Dashboard: session counters; activity log retains action names/outcomes only in memory.

## Scope / safety
This is a frontend prototype, not a trained AI product. No real accounts, RBAC, tenant isolation, evidence upload, Django API, database, payments, hospital connections, external threat lookups or actual referrals. All module inputs and history are ephemeral. Links are parsed as text and never fetched. Use fictional inputs only. Risk scores are illustrative and do not establish safety, fraud, guilt, or certification. Module form state resets when leaving the screen. Dashboard activity lasts until refresh. Production implementation should follow the separate SRS, including tenant boundaries, private evidence, and human review. No claims of verified competition eligibility or measured accuracy.
