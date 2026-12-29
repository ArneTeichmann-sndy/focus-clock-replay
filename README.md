# Focus Clock Replay
Run node --test test.mjs and node run.mjs fixture.json with Node 22+.
Pass a JSON trace with duration and events using elapsed milliseconds from
a shared monotonic origin. start, pause, resume, tick, hidden, visible, wake,
reload and reset are supported. Include observed fields to compare an app
with the reference. A mismatch returns exit 1. Hidden and sleep time count
unless explicitly paused. reload models restored state, it does not open a
browser. Completion counts are cumulative across sessions. No telemetry.
Only use synthetic traces. Licensed under MIT.
