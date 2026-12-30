export const bases=[['228','Article 228 - theft',6,36],['229.1','Article 229(1)',12,60],['229.2','Article 229(2)',24,84],['229.3','Article 229(3)',36,120]];
export const checks=[
'Was the person at least 18 at the time?',
'Is this a single completed offense under the current Romanian Criminal Code?',
'Does the document identify the underlying article and, for Article 229, its paragraph?',
'Can you rule out material loss exceeding RON 2,000,000?',
'Can you rule out other changes to the sentencing range or a special sentencing regime?'];
export const questions=[
['force','Was violence, a threat or incapacitation used to take or keep the item, remove traces of the offense or escape?'],
['entrusted','Had the item already been entrusted to the person for a particular purpose?'],
['found','Was it found or received by mistake or by chance?'],
['taking','Was movable property taken without the consent of the person who held it?'],
['vehicle','Was a vehicle taken solely for unauthorized temporary use?'],
['intent','Is there an allegation that the person intended to appropriate the property unlawfully?'],
['one','Was the item taken on public transport, at night, by someone masked or disguised, by breaking in, climbing over an obstacle, using a real key without authority or a false key, or disabling an alarm or surveillance system?'],
['two','Did this involve cultural heritage property, unlawful entry into a home or professional premises, or someone carrying a weapon?'],
['three','Does the document identify a special type of property under Article 229(3), such as certain parts of electricity networks or irrigation systems?']];
const manual=message=>({status:'manual',message});
const time=m=>[Math.floor(m/12)===1?'1 year':m>=12?Math.floor(m/12)+' years':'',m%12===1?'1 month':m%12?m%12+' months':''].filter(Boolean).join(' and ');
export function calculate({base,mode,answers}={}){
 const row=bases.find(v=>v[0]===base);
 if(!row||!['normal','vehicle'].includes(mode)||!Array.isArray(answers)||answers.length!==5||!checks.every((_,i)=>answers[i]===true))return manual('Check the article and each condition. The standard range cannot be calculated from these answers. Ask a Romanian lawyer to review the document.');
 const [,label,a,b]=row,veh=mode==='vehicle',min=veh?a*2/3:a,max=veh?b*2/3:b;
 return {status:'interval',min,max,fine:base==='228',message:label+'. The basic prison term ranges from '+time(a)+' to '+time(b)+'. '+(veh?'Article 230(1) reduces both limits by one third. The resulting range is '+time(min)+' to '+time(max)+'. ':'')+(base==='228'?'A criminal fine is also possible. Its amount is outside this calculation. ':'')+'The court decides the sentence in an individual case.'};
}
const alt=(slug,label,message)=>({status:'alternative',slug,label,message});
export function guide(a={}){
 if(!a||!questions.every(([k])=>[true,false,null].includes(a[k])))return manual('Answer every question. Select “Not sure” if you need more information.');
 if(a.force)return alt('robbery','Read about robbery','Check the connection between the force or threat and the taking. Article 233 may be relevant.');
 if(a.entrusted&&a.found)return manual('Check how the item first came into the person’s hands. The answers point to different situations.');
 if(a.entrusted)return alt('breach-of-trust','Read about breach of trust','Check the purpose of the handover and the duty to return the item under Article 238.');
 if(a.found)return alt('keeping-found-property','Read about found property','Check whether possession had been lost and how the person obtained the item. Article 243 may apply.');
 if(a.taking!==true||[a.force,a.entrusted,a.found,a.vehicle].includes(null))return manual('Clarify how the item was taken and whether there was permission.');
 if(a.vehicle&&a.intent)return manual('Clarify whether the initial purpose was temporary use or appropriation.');
 if(a.vehicle)return alt('unauthorized-use-of-a-vehicle','Read about taking a vehicle without consent','Check Article 230(1) and the evidence of the original purpose.');
 if(a.intent!==true)return manual('Clarify the alleged intent to appropriate the item.');
 const t=[a.one,a.two,a.three];
 if(t.includes(null))return manual('Some circumstances remain unclear. Check them before distinguishing theft from aggravated theft.');
 const ns=t.flatMap((v,i)=>v?['('+String(i+1)+')']:[]);
 return ns.length?{status:'indicators',message:'Check Article 229 '+ns.join(', ')+'. Each circumstance requires evidence. Do not add the ranges together.'}:{status:'basic',message:'Your answers identify no circumstance listed in Article 229. Check Article 228, particularly consent and intent.'};
}
