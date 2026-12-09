import test from 'node:test';import assert from 'node:assert/strict';import {counterText,counterValue} from '../src/scroll-effects.mjs';
test('preserves exact company metrics and plus suffix',()=>{for(const n of [50,4000,30,5000,120,10]){assert.equal(counterText(n,'+',0),'0+');assert.equal(counterText(n,'+',1),n+'+');}});
test('counter progresses monotonically without exceeding target',()=>{let prior=0;for(let i=0;i<=100;i++){const v=counterValue(5000,i/100);assert.ok(v>=prior&&v<=5000);prior=v;}});
test('progress clamped at boundaries and plain numeric totals preserved',()=>{assert.equal(counterValue(30,-1),0);assert.equal(counterValue(30,2),30);assert.equal(counterText(10,'',1),'10');});
