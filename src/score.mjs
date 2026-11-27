export function scoreAccountChurnRisk({
  inactivityDays = 0,
  seatDropPct = 0,
  pastDue = false,
  failedWebhooks7d = 0
} = {}) {
  let score = 0;
  const reasons = [];
  if (pastDue) { score += 40; reasons.push('stripe_past_due'); }
  if (seatDropPct >= 20) { score += 25; reasons.push('seat_contraction'); }
  else if (seatDropPct > 0) { score += 10; reasons.push('minor_seat_drop'); }
  if (inactivityDays >= 14) { score += 25; reasons.push('inactivity_14d_plus'); }
  else if (inactivityDays >= 7) { score += 12; reasons.push('inactivity_7d_plus'); }
  if (failedWebhooks7d >= 5) { score += 15; reasons.push('integration_errors'); }
  score = Math.min(100, Math.max(0, score));
  const tier = score >= 70 ? 'CRITICAL' : score >= 40 ? 'ELEVATED' : 'LOW';
  return { score, tier, reasons };
}
