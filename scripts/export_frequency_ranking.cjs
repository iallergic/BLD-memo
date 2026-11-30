'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const box={window:{}};vm.runInNewContext(fs.readFileSync('frequency-data.js','utf8'),box);
const data=box.window.BLD_REALISTIC,abc='ABCDEFGHIJKLMNOPQRSTUVWX';
const order=abc.split('').flatMap(a=>abc.split('').map(b=>a+b)).sort((a,b)=>{
 const score=p=>data.edgeCounts[abc.indexOf(p[0])*24+abc.indexOf(p[1])]/data.edgeTotal+data.cornerCounts[abc.indexOf(p[0])*24+abc.indexOf(p[1])]/data.cornerTotal;
 return score(b)-score(a)||a.localeCompare(b);
});
const header='Rank,Tier,Pair,Edge memo occurrences,Corner memo occurrences,Edge memo share pct,Corner memo share pct,Equal-weight combined share pct';
fs.writeFileSync('frequency-ranking.csv',header+'\n'+order.map((pair,i)=>{const k=abc.indexOf(pair[0])*24+abc.indexOf(pair[1]),e=data.edgeCounts[k],c=data.cornerCounts[k],ep=100*e/data.edgeTotal,cp=100*c/data.cornerTotal;return [i+1,(i/96|0)+1,pair,e,c,ep.toFixed(6),cp.toFixed(6),((ep+cp)/2).toFixed(6)].join(',');}).join('\n')+'\n');
