#!/usr/bin/env node
import { scoreAccountChurnRisk } from '../src/score.mjs';
const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('=')));
const res = scoreAccountChurnRisk({
  inactivityDays: Number(args['inactivity-days'] || 18),
  seatDropPct: Number(args['seat-drop-pct'] || 25),
  pastDue: args['past-due'] === 'true',
  failedWebhooks7d: Number(args['failed-webhooks'] || 2)
});
console.log(JSON.stringify(res, null, 2));
