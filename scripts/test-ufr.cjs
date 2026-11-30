'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const randomMove=require('./simulate_scramble_frequency.js');
const randomState=require('./simulate_memo_frequency.js');
for(const engine of [randomMove,randomState]){
 assert.equal(engine.corners.buffer,2);
 assert.equal(engine.edges.buffer,20);
 const ids=engine.corners.pieces[engine.corners.pieceOf[2]].map(i=>'ABCDEFGHIJKLMNOPQRSTUVWX'[i]).sort();
 assert.deepEqual(ids,['C','J','M']);
 (engine.tests||engine.test)();
}
const box={window:{}};vm.runInNewContext(fs.readFileSync('frequency-data.js','utf8'),box);
const data=box.window.BLD_REALISTIC;
assert.equal(data.samples,1000000);
assert.equal(data.buffers.corners,'UFR / Speffz C');
assert.equal(data.parityErrors,0);
const abc='ABCDEFGHIJKLMNOPQRSTUVWX';
for(let i=0;i<576;i++){
 const pair=abc[i/24|0]+abc[i%24];
 if(/[CJM]/.test(pair))assert.equal(data.cornerCounts[i],0,pair);
 const h=parseInt(data.cornerSeenHex[i/4|0],16);
 assert.equal(Boolean((h>>(3-i%4))&1),data.cornerCounts[i]>0,pair);
}
for(const letter of 'AER')assert(data.cornerCounts.some((n,i)=>n>0&&(abc[i/24|0]===letter||abc[i%24]===letter)));
const before={window:{}};vm.runInNewContext(require('node:child_process').execFileSync('git',['show','HEAD:frequency-data.js'],{encoding:'utf8'}),before);
assert.deepEqual(Array.from(data.edgeCounts),Array.from(before.window.BLD_REALISTIC.edgeCounts));
for(let n=0;n<200;n++){
 const pairs=randomState.sampleSequence('corner',3);
 assert(pairs&&pairs.length===3);
 assert(!/[CJM]/.test(pairs.join('')));
}
const csv=fs.readFileSync('frequency-ranking.csv','utf8').trim().split('\n');
assert.equal(csv.length,577);
for(const line of csv.slice(1)){const fields=line.split(','),pair=fields[2],i=abc.indexOf(pair[0])*24+abc.indexOf(pair[1]);assert.equal(Number(fields[3]),data.edgeCounts[i]);assert.equal(Number(fields[4]),data.cornerCounts[i]);}
console.log('UFR geometry, 1m observation flags, unchanged DF edge counts, 200 corner sequences and CSV counts passed.');
