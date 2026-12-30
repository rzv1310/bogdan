import {calculeaza as c,orienteaza as o,intrebari,conditii} from './patrimoniu.mjs';
import assert from 'node:assert/strict';
const x={baza:'228',mod:'normal',raspunsuri:conditii.map(()=>true)};
for(const [baza,a,b,d,e] of [['228',6,36,4,24],['229.1',12,60,8,40],['229.2',24,84,16,56],['229.3',36,120,24,80]]){
 for(const [mod,m,n] of [['normal',a,b],['vehicul',d,e]]){
 const z=c({...x,baza,mod});assert.deepEqual([z.min,z.max,z.amenda],[m,n,baza==='228']);}}
for(let i=0;i<5;i++)for(let v of [false,null,undefined])assert.equal(c({...x,raspunsuri:x.raspunsuri.map((k,j)=>j===i?v:k)}).status,'manual');
for(let y of [{baza:'229'},{mod:'terminal'},{raspunsuri:[]}])assert.equal(c({...x,...y}).status,'manual');
const a=Object.fromEntries(intrebari.map(([k])=>[k,['luare','scop'].includes(k)]));
assert.equal(o(a).status,'baza');
for(let [k,s] of [['violenta','talharie'],['incredintat','abuz-de-incredere'],['gasit','insusirea-bunului-gasit'],['folosinta','furt-in-scop-de-folosinta']])assert.equal(o({...a,[k]:true,scop:false}).slug,s);
for(let k of ['tip1','tip2','tip3'])assert.equal(o({...a,[k]:true}).status,'indicii');
for(let k of Object.keys(a))assert.equal(o({...a,[k]:null}).status,'manual');
assert.equal(o({...a,tip1:true,tip2:true}).mesaj.includes('(1), (2)'),true);
assert.equal(o({...a,folosinta:true}).status,'manual');
assert.equal(o({}).status,'manual');
console.log('OK');
