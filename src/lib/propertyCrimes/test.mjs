import {calculate as c,guide as o,questions,checks} from './property.mjs';
import assert from 'node:assert/strict';
const x={base:'228',mode:'normal',answers:checks.map(()=>true)};
for(const [base,a,b,d,e] of [['228',6,36,4,24],['229.1',12,60,8,40],['229.2',24,84,16,56],['229.3',36,120,24,80]]){
 for(const [mode,m,n] of [['normal',a,b],['vehicle',d,e]]){
 const z=c({...x,base,mode});assert.deepEqual([z.min,z.max,z.fine],[m,n,base==='228']);}}
for(let i=0;i<5;i++)for(let v of [false,null,undefined])assert.equal(c({...x,answers:x.answers.map((k,j)=>j===i?v:k)}).status,'manual');
for(let y of [{base:'229'},{mode:'terminal'},{answers:[]}])assert.equal(c({...x,...y}).status,'manual');
const a=Object.fromEntries(questions.map(([k])=>[k,['taking','intent'].includes(k)]));
assert.equal(o(a).status,'basic');
for(let [k,s] of [['force','robbery'],['entrusted','breach-of-trust'],['found','keeping-found-property'],['vehicle','unauthorized-use-of-a-vehicle']])assert.equal(o({...a,[k]:true,intent:false}).slug,s);
for(let k of ['one','two','three'])assert.equal(o({...a,[k]:true}).status,'indicators');
for(let k of Object.keys(a))assert.equal(o({...a,[k]:null}).status,'manual');
assert.equal(o({...a,one:true,two:true}).message.includes('(1), (2)'),true);
assert.equal(o({...a,vehicle:true}).status,'manual');
assert.equal(o({}).status,'manual');
console.log('OK');
