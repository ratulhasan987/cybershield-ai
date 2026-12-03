# CyberShield AI
AETHERMIND 2026 | CUB Cyber Sentinels | Proposed Fintech track

## Run locally
Use Node.js 22+.
```bash
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run build` before deployment.

## Publish
Create an empty public GitHub repository named cybershield-ai. In this folder run:
```bash
git init
git add .
git commit -m "Initial CyberShield prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cybershield-ai.git
git push -u origin main
```
In Vercel, Add New > Project > Import the repository > Next.js > Deploy. No environment variables required. Use the actual generated URL in the submission.

## Scope
Client-side heuristic demonstration, not a trained AI model or live threat intelligence. No URLs are visited; no submitted content is sent to a server. Scores are illustrative, not probabilities. Use synthetic samples only. Planned: labeled bilingual dataset, evaluated ML classifier, reputation service, consent-based reporting, screenshot OCR. No accuracy or traction claims have been validated.
