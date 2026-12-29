// Pure event replay. No timers, accounts, browser storage or telemetry.
export function replay(events, duration = 1500000) {
  if (!Number.isSafeInteger(duration) || duration <= 0) throw Error('duration');
  let phase = 'idle', remaining = duration, last = 0, completions = 0, session = 0;
  const trace = [], alerts = [];
  for (const {at, type, observed} of events) {
    if (!Number.isSafeInteger(at) || at < last) throw Error('non-monotonic clock');
    if (phase === 'running') {
      remaining = Math.max(0,remaining - (at-last));
      if (!remaining) { phase = 'done'; completions++; }
    }
    last = at;
    switch (type) {
      case 'start':
        if (phase === 'idle' || phase === 'done') {
          phase = 'running'; session++; remaining = duration;
        }
        break;
      case 'pause': if (phase === 'running') phase = 'paused'; break;
      case 'resume': if (phase === 'paused') phase = 'running'; break;
      case 'reset': phase = 'idle'; remaining = duration; break;
      case 'hidden': case 'visible': case 'wake': case 'tick': case 'reload': break;
      default: throw Error('unknown event');
    }
    const row = {at, phase, remaining, completions, session};
    trace.push(row);
    for (const field of ['phase','remaining','completions','session']) {
      if (observed && Object.hasOwn(observed,field) && observed[field] !== row[field])
        alerts.push({at,field,expected:row[field],actual:observed[field]});
    }
  }
  return {trace,alerts};
}
