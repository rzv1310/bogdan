import { describe, expect, it } from 'vitest';
import { paginateRehabilitation, type MeasuredParagraph } from './pdf-pagination';
const p = (count: number, paragraph: number, label = false): MeasuredParagraph => ({label, lines: Array.from({length:count},(_,i)=>({text:`${paragraph}:${i}`,paragraph,size:11,lineHeight:10,before:0,after:0,bold:label,centered:false}))});
const ids = (pages: ReturnType<typeof paginateRehabilitation>) => pages.map(page=>page.map(line=>line.text));
describe('rehabilitation PDF pagination',()=>{
 it('keeps date and signature with substantive text when the date fits but signature does not',()=>{
  const pages=paginateRehabilitation([p(7,0),p(1,1,true),p(1,2),p(1,3,true),p(1,4),p(1,5,true),p(1,6)],100,3);
  expect(ids(pages)).toEqual([Array.from({length:7},(_,i)=>`0:${i}`),['1:0','2:0','3:0','4:0','5:0','6:0']]);
 });
 it('moves the whole final rubric when only its heading would fit',()=>{
  const pages=paginateRehabilitation([p(8,0),p(1,1,true),p(2,2),p(3,3)],100,3);
  expect(pages[1].map(l=>l.paragraph)).toEqual([1,2,2,3,3,3]);
 });
 it('keeps all label lines with at least two value lines',()=>{
  const pages=paginateRehabilitation([p(7,0),p(2,1,true),p(7,2),p(3,3)],100,3);
  expect(pages[0]).toHaveLength(7);
  expect(pages[1].slice(0,4).map(l=>l.paragraph)).toEqual([1,1,2,2]);
 });
 it('keeps at least two lines on both sides of long paragraph breaks and at the end with the signature',()=>{
  const paragraphs=[p(1,0,true),p(28,1),p(3,2)];
  const pages=paginateRehabilitation(paragraphs,100,2);
  expect(pages).toHaveLength(4);
  for(const page of pages) expect(page.filter(l=>l.paragraph===1).length).toBeGreaterThanOrEqual(2);
  expect(pages.at(-1)!.slice(-3).map(l=>l.paragraph)).toEqual([2,2,2]);
  expect(pages.flat()).toEqual(paragraphs.flatMap(p=>p.lines));
 });
 it('uses measured heights including spacing and preserves short paragraphs whole',()=>{
  const paragraphs=[p(3,0),p(3,1),p(2,2),p(2,3)]; paragraphs[0].lines[0].before=20;
  const pages=paginateRehabilitation(paragraphs,100,3);
  expect(pages[0].map(l=>l.paragraph)).toEqual([0,0,0,1,1,1]);
  for(const page of pages) expect(page.reduce((n,l)=>n+l.before+l.after+l.lineHeight,0)).toBeLessThanOrEqual(100);
 });
 it.each([1,2,3])('plans %i pages without empty pages',count=>{
  const pages=paginateRehabilitation([p(count*10-4,0),p(1,1,true),p(1,2),p(2,3)],100,3);
  expect(pages).toHaveLength(count); expect(pages.every(p=>p.length>0)).toBe(true);
 });
});

it('never isolates a one-line middle fragment when spacing nearly fills a continuation page',()=>{
 const paragraphs=[p(30,0),p(1,1,true),p(1,2),p(2,3)];
 paragraphs[0].lines[10].before=75;
 const pages=paginateRehabilitation(paragraphs,100,3);
 for(const page of pages) {
  const middle=page.filter(l=>l.paragraph===0);
  if(middle.length) expect(middle.length).toBeGreaterThanOrEqual(2);
 }
 expect(pages.flat()).toEqual(paragraphs.flatMap(p=>p.lines));
});

it('keeps short user paragraphs whole across blank-line separators',()=>{
 const body=p(9,1); body.lines[2].text='';body.lines[5].text='';
 const paragraphs=[p(5,0),body,p(1,2,true),p(1,3),p(2,4)];
 const pages=paginateRehabilitation(paragraphs,100,4);
 for(const pair of [['1:0','1:1'],['1:3','1:4'],['1:6','1:7','1:8']]) {
  const where=pages.findIndex(page=>page.some(line=>line.text===pair[0]));
  expect(pages[where].map(line=>line.text)).toEqual(expect.arrayContaining(pair));
 }
});
