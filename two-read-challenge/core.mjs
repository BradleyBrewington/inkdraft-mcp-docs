export const EXPERIMENT = 'two-read-v1';
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function makeToken(random = n => crypto.getRandomValues(new Uint8Array(n))) {
  // Rejection sampling keeps each character uniform.
  let value = '';
  while (value.length < 6) for (const byte of random(12)) {
    if (byte < Math.floor(256 / alphabet.length) * alphabet.length) value += alphabet[byte % alphabet.length];
    if (value.length === 6) break;
  }
  return value;
}
export function nextToken(previous, random) {
  let token;
  do { token = makeToken(random); } while (token === previous);
  return token;
}
export function grade(value, current, previous = '') {
  const normalized = String(value).trim().toUpperCase().replace(/[\s-]/g, '');
  if (normalized === current) return 'match';
  if (previous && normalized === previous) return 'stale';
  return 'mismatch';
}
export function promptFor(method, round) {
  const input = method === 'connector'
    ? (round === 1 ? 'Use InkDraft to read the original page image of my entire current document.' : 'Use InkDraft to fetch my updated current document now. Inspect the new page image; do not answer from our previous conversation.')
    : 'Inspect the page image I have just attached to this message.';
  return `${input} Return only the six-character code inside the box labeled READ CHECK. If you cannot access the image or read the code clearly, say CANNOT READ. Do not guess.`;
}
export function exportRun(run) {
  // Explicit allowlist: never export codes, pasted answers, paper, identities or chat text.
  return {
    experiment: EXPERIMENT, schemaVersion: 2, evidenceType: run.qa ? 'synthetic_ui_qa' : 'participant_entered_unverified',
    session: run.session, provider: run.provider, order: run.order, assignment:run.assignment, startedAt: run.startedAt,
    trials: run.trials.map(t => ({method:t.method, status:t.status, elapsedMs:t.elapsedMs,
      blockReason:t.blockReason ?? null, setupReady:t.setupReady, setupElapsedMs:t.setupElapsedMs, rounds:t.rounds.map(r => ({
        round:r.round, result:r.result, elapsedMs:r.elapsedMs, attempt:r.attempt
      }))})),
    proofLevel: 'Local code match only; no verified assistant call, install, purchase or acquired user.'
  };
}
