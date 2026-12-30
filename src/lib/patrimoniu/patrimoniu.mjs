// Motor comun RO. Fără date personale, requesturi sau stocare.
export const variante=[
 ['228','Art. 228 - furt',6,36],
 ['229.1','Art. 229 alin. (1)',12,60],
 ['229.2','Art. 229 alin. (2)',24,84],
 ['229.3','Art. 229 alin. (3)',36,120]
];
export const conditii=[
 'Persoana era majoră la data faptei?',
 'Este vorba despre o singură faptă consumată, supusă Codului penal actual?',
 'Ai identificat în act articolul și, pentru art. 229, alineatul aplicabil?',
 'Este exclusă o pagubă materială mai mare de 2.000.000 de lei?',
 'Este exclusă aplicarea altor cauze de modificare a limitelor sau a unui regim special?'
];
export const moduri=[['normal','Art. 228 sau art. 229, fără art. 230'],['vehicul','Art. 230 alin. (1) pentru un vehicul, cu trimitere la art. 228 sau 229']];
export const intrebari=[
 ['violenta','Au existat violențe, amenințări, punerea cuiva în stare de inconștiență sau în imposibilitatea de a se apăra, pentru a lua ori păstra bunul, a înlătura urmele sau a scăpa?'],
 ['incredintat','Bunul fusese deja încredințat persoanei pentru un anumit scop?'],
 ['gasit','Bunul a fost găsit sau a ajuns din eroare ori întâmplător la acea persoană?'],
 ['luare','Se discută despre luarea unui bun mobil aflat la altcineva, fără acordul persoanei care îl avea?'],
 ['folosinta','Este vorba despre un vehicul luat doar pentru a fi folosit pe nedrept?'],
 ['scop','Se susține că persoana a vrut să își însușească bunul pe nedrept?'],
 ['tip1','Este invocată vreuna dintre următoarele împrejurări privind furtul: comiterea într-un mijloc de transport în comun, comiterea în timpul nopții, mascarea, deghizarea, travestirea, efracția, escaladarea, folosirea fără drept a unei chei adevărate ori a unei chei mincinoase sau scoaterea din funcțiune a alarmei ori a supravegherii?'],
 ['tip2','Se invocă un bun din patrimoniul cultural, violarea domiciliului sau a sediului profesional ori faptul că persoana avea asupra sa o armă?'],
 ['tip3','Este indicată o categorie specială din art. 229 alin. (3), de exemplu componente ale rețelelor electrice sau ale sistemelor de irigații?']
];
const manual=mesaj=>({status:'manual',mesaj});
const raspuns=x=>[true,false,null].includes(x);
const timp=m=>[Math.floor(m/12)===1?'1 an':m>=12?Math.floor(m/12)+' ani':'',m%12===1?'1 lună':m%12?m%12+' luni':''].filter(Boolean).join(' și ');
export function calculeaza({baza,mod,raspunsuri=[]}={}){
 const row=variante.find(v=>v[0]===baza);
 if(!row||!moduri.some(v=>v[0]===mod)||!Array.isArray(raspunsuri)||raspunsuri.length!==conditii.length||!conditii.every((_,i)=>raspunsuri[i]===true))
  return manual('Verifică articolul și condițiile de aplicare. Pentru o situație neclară ori specială, limitele trebuie analizate separat.');
 const [,nume,a,b]=row,veh=mod==='vehicul',min=veh?a*2/3:a,max=veh?b*2/3:b;
 return {status:'interval',min,max,amenda:baza==='228',mesaj:nume+'. Limitele de bază sunt între '+timp(a)+' și '+timp(b)+' de închisoare.'+(veh?' Art. 230 alin. (1) reduce fiecare limită cu o treime. Intervalul rezultat este de la '+timp(min)+' la '+timp(max)+' de închisoare.':'')+(baza==='228'?' Legea permite și amenda penală. Instrumentul nu calculează cuantumul amenzii.':'')+' Acestea sunt limite legale pentru ipoteza aleasă. Instanța stabilește pedeapsa concretă.'};
}
export function orienteaza(a={}){
 if(!a||!intrebari.every(([k])=>raspuns(a[k])))return manual('Răspunde la toate întrebările. Poți alege „Nu știu”.');
 if(a.violenta)return {status:'alternativa',slug:'talharie',mesaj:'Verifică legătura dintre violență sau amenințare și luarea bunului. Poate fi relevant art. 233 privind tâlhăria.'};
 if(a.incredintat&&a.gasit)return manual('Răspunsurile indică situații diferite. Verifică mai întâi cum a ajuns bunul la persoană.');
 if(a.incredintat)return {status:'alternativa',slug:'abuz-de-incredere',mesaj:'Verifică titlul, scopul predării și obligația de restituire. Poate fi relevant art. 238.'};
 if(a.gasit)return {status:'alternativa',slug:'insusirea-bunului-gasit',mesaj:'Verifică dacă posesia fusese pierdută și în ce condiții a ajuns bunul la persoană. Poate fi relevant art. 243.'};
 if(a.luare!==true||a.violenta===null||a.incredintat===null||a.gasit===null||a.folosinta===null)return manual('Datele despre luarea bunului sunt insuficiente. Verifică împrejurările și actele înainte de a trage o concluzie.');
 if(a.folosinta&&a.scop)return manual('Clarifică dacă scopul era folosirea temporară sau însușirea vehiculului.');
 if(a.folosinta)return {status:'alternativa',slug:'furt-in-scop-de-folosinta',mesaj:'Verifică art. 230 alin. (1). Contează scopul inițial și împrejurările luării vehiculului.'};
 if(a.scop!==true)return manual('Scopul însușirii pe nedrept trebuie clarificat.');
 const tip=[a.tip1,a.tip2,a.tip3];
 if(tip.includes(null))return manual('Există împrejurări neclare. Nu se poate diferenția în siguranță furtul simplu de cel calificat.');
 const nr=tip.flatMap((v,i)=>v?['('+String(i+1)+')']:[]);
 return nr.length?{status:'indicii',mesaj:'Merită verificat art. 229, alin. '+nr.join(', ')+'. Fiecare împrejurare trebuie dovedită. Limitele nu se adună.'}:{status:'baza',mesaj:'Pe baza răspunsurilor nu ai indicat o împrejurare din art. 229. Verifică elementele art. 228, inclusiv consimțământul și scopul luării.'};
}
