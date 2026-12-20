import {reper,aziBucuresti} from './termen.mjs';
import assert from 'node:assert/strict';
for(const [x,y] of [['2026-01-31','2026-04-30'],['2026-06-15','2026-09-15'],['2023-11-30','2024-02-29'],['2025-11-30','2026-02-28'],['2026-06-12','2026-09-12'],['2026-09-25','2026-12-25']])assert.equal(reper(x,true,'2026-12-20').iso,y);
assert(reper('2026-06-12',true,'2026-12-20').weekend);
assert.equal(reper('',false),null);
for(const x of ['','2026-02-29','2026-13-01','2026-12-21'])assert.throws(()=>reper(x,true,'2026-12-20'));
assert.equal(aziBucuresti(new Date('2026-07-01T22:30:00Z')),'2026-07-02');
