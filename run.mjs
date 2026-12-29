import {readFileSync} from 'node:fs';
import {replay} from './clock.mjs';
const input = JSON.parse(readFileSync(process.argv[2] || new URL('./fixture.json',import.meta.url)));
const result = replay(input.events,input.duration);
console.log(JSON.stringify(result,null,2));
process.exitCode = Number(result.alerts.length > 0);
