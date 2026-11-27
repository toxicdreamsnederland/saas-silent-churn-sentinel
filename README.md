# SaaS Silent Churn Sentinel (V010)

[![ChurnSentinel Live](https://img.shields.io/badge/ChurnSentinel-churnsentinel.dynonode.com-10b981)](https://churnsentinel.dynonode.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)

Deterministic, Zero-LLM B2B SaaS churn risk scorer combining Stripe `past_due` invoices, seat contraction, inactivity streaks, and webhook failures before cancellation happens.

## Quickstart
```bash
npx -y github:toxicdreamsnederland/saas-silent-churn-sentinel --inactivity-days=18 --seat-drop-pct=25 --past-due=true
```

## Live SaaS Suite
- **Silent Churn Sentinel (Managed Workspace + Slack/Webhook Alerts · €29/mo):** [https://churnsentinel.dynonode.com](https://churnsentinel.dynonode.com)
- **ShipWithCode Weekly AI Research & Production Digest (€9/mo Pro):** [https://shipwithcode.dynonode.com](https://shipwithcode.dynonode.com)
- **DynoNode AdStudio Brand Vault & C2PA Short Video SaaS:** [https://studio.dynonode.com](https://studio.dynonode.com)
