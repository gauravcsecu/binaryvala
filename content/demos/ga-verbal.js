/* demos for ga-verbal */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Grammar",0,5],["Vocabulary & analogy",5,12],["Reading comprehension",12,13]] */
/* GA Verbal demos (gap fill for Day 1-2 notes) */
const DGV=[];
const tw=(s,fs)=>Math.round([...String(s)].length*(fs||16)*0.62+22);
/* a row of word boxes, auto width, wraps at the stage edge */
function sent(pre,ws,x0,y,o={}){const fs=o.fs||14,gap=o.gap||8,h=o.h||34,lh=o.lh||50;let x=x0,yy=y;
 return ws.map((w,i)=>{const t=Array.isArray(w)?w:[w,''];const W=Math.max(o.min||40,tw(t[0],fs));if(x+W>504){x=x0;yy+=lh}const b=B(pre+i,x,yy,t[0],{w:W,h,fs,t:t[1]||''});x+=W+gap;return b})}
const chip=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:tw(s,15),h:32,fs:15},o||{}));
const opt=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({w:tw(s,14),h:32,fs:14},o||{}));

/* 1 */DGV.push({title:'Neither … nor: verb follows the nearer subject',H:300,code:['Neither X nor Y  +  verb','verb agrees with the NEARER subject (Y)','Neither the teacher nor the students ___ present.','"students" is plural  →  were','Swap them: … nor the teacher ___  →  was'],steps:[
 S(2,[...sent('w',['Neither','the teacher','nor','the students','____','present.'],20,34)]),
 S(1,[P('w1',{dm:1}),P('w3',{t:'hi'}),L('far',170,24,'far',{}),L('nr',355,24,'nearest: plural',{t:'b'})]),
 S(3,[P('w4',{v:'were',t:'ok',m:'ok'})],'were'),
 S(4,[...sent('z',['Neither','the students','nor','the teacher','____','present.'],20,174)]),
 S(4,[P('z1',{dm:1}),P('z3',{t:'hi'}),P('z4',{v:'was',t:'ok',m:'ok'}),L('far2',175,164,'far',{}),L('nr2',355,164,'nearest: singular',{t:'b'})],'was')]});
/* 2 */DGV.push({title:'"One of the + plural noun" takes a singular verb',H:240,code:['One of the boys ___ absent.','The subject is "One", not "boys"','"of the boys" only describes it','One → singular → is'],steps:[
 S(0,sent('w',['One','of the boys','____','absent.'],60,60,{fs:16,h:40})),
 S(1,[P('w0',{t:'hi'}),L('s',85,130,'subject',{t:'b'})]),
 S(2,[P('w1',{dm:1}),L('d',185,154,'just a description',{})]),
 S(3,[P('w2',{v:'is',t:'ok',m:'ok'}),L('x',260,190,'"are" ✗   (boys is not the subject)',{t:'bad'})],'is')]});

/* 3 */DGV.push({title:'senior / junior / superior / prior + TO',H:250,code:['He is senior ___ me by two years.','Latin comparatives (-ior) take "to", never "than"','senior to · junior to · superior to · prior to'],steps:[
 S(0,sent('w',['He is senior','____','me by two years.'],40,40,{fs:16,h:40})),
 S(1,[chip('c0',40,130,'than',{t:'bad'}),chip('c1',150,130,'to',{t:'ok'}),chip('c2',240,130,'from'),chip('c3',350,130,'over')]),
 S(1,[P('c0',{m:'x',sh:1}),P('c2',{dm:1}),P('c3',{dm:1}),P('c1',{m:'ok'}),P('w1',{v:'to',t:'ok'})],'to'),
 S(2,[L('r',260,210,'junior to · superior to · prior to',{t:'b',fs:15})],'senior to')]});

/* 4 */{const R=[['university','"yoo"','a'],['European','"yoo"','a'],['one-way','"wun"','a'],['hour','"aw" (h silent)','an'],['honorable','"on" (h silent)','an'],['MBA','"em"','an']];
DGV.push({title:'a / an goes by the first SOUND, not the letter',H:360,code:['consonant sound → a','vowel sound → an','spelling se nahi, bolne se decide karo'],steps:[
 S(0,[B('h0',30,14,'word',{t:'hd',w:150,h:28}),B('h1',196,14,'first sound',{t:'hd',w:190,h:28}),B('h2',402,14,'article',{t:'hd',w:90,h:28}),...R.map((r,i)=>B('w'+i,30,52+i*48,r[0],{w:150,h:38,fs:15}))]),
 ...R.map((r,i)=>S(r[2]==='a'?0:1,[B('s'+i,196,52+i*48,r[1],{w:190,h:38,fs:13,t:'fr'}),B('a'+i,402,52+i*48,r[2],{w:90,h:38,t:r[2]==='a'?'hi':'ok'})])),
 S(2,[],'a university · an hour')]})}

/* 5 */DGV.push({title:'GATE 2025: Ravi had ___ younger brother …',H:300,code:['Ravi had ___ younger brother who taught at ___ university.','He was widely regarded as ___ honorable man.','younger: "y" consonant sound → a','university: "yoo" consonant sound → a','honorable: h silent, "o" vowel sound → an'],steps:[
 S(0,[opt('b0',30,40,'___ younger'),opt('b1',190,40,'___ university'),opt('b2',370,40,'___ honorable')]),
 S(2,[P('b0',{v:'a younger',t:'ok'}),L('l0',95,100,'"y" sound',{})]),
 S(3,[P('b1',{v:'a university',t:'ok'}),L('l1',265,100,'"yoo" sound',{})]),
 S(4,[P('b2',{v:'an honorable',t:'ok'}),L('l2',440,100,'h silent',{})]),
 S(4,[opt('o0',30,170,'A) a; a; an',{t:'ok',m:'ok'}),opt('o1',200,170,'B) the; an; a',{dm:1}),opt('o2',30,220,'C) a; an; a',{t:'bad',m:'x'}),opt('o3',200,220,'D) an; an; a',{dm:1}),L('tr',420,252,'trap: "an university"',{t:'bad'})],'A) a; a; an')]});

/* 6 */DGV.push({title:'Analogy: Bird : Nest :: Bee : ?',H:300,code:['Step 1: A-B ka rishta ek sentence me bolo','  "A bird LIVES IN a nest"','Step 2: wahi sentence C pe lagao','  "A bee LIVES IN a ___"  →  hive'],steps:[
 S(0,[chip('a',40,40,'Bird'),chip('b',300,40,'Nest'),A('ab','a','b',{hz:1})]),
 S(1,[L('r1',200,36,'lives in',{t:'y',fs:14})]),
 S(2,[chip('c',40,120,'Bee'),B('d',300,120,'?',{t:'gh',w:80,h:32}),A('cd','c','d',{hz:1,c:'y'}),L('r2',200,116,'lives in',{t:'y',fs:14})]),
 S(3,[opt('o0',40,210,'Kennel (dog)',{t:'bad'}),opt('o1',190,210,'Hammock',{t:'bad'}),opt('o2',300,210,'Hive',{t:'ok',m:'ok'}),opt('o3',390,210,'Lair',{t:'bad'})]),
 S(3,[P('d',{v:'Hive',t:'ok'}),P('o0',{dm:1}),P('o1',{dm:1}),P('o3',{dm:1})],'Hive')]});

/* 7 */DGV.push({title:'GATE 2026: Water : P :: Food : Q',H:290,code:['Water quenches THIRST (the need it meets)','Food satisfies HUNGER','Same relation both sides → P = Thirst, Q = Hunger','Satiated = result (pet bhara), not the need → ✗'],steps:[
 S(0,[chip('w',40,40,'Water'),B('p',320,40,'P',{t:'gh',w:110,h:32}),A('wp','w','p',{hz:1}),chip('f',40,120,'Food'),B('q',320,120,'Q',{t:'gh',w:110,h:32}),A('fq','f','q',{hz:1})]),
 S(0,[P('p',{v:'Thirst',t:'ok'}),L('r1',215,36,'meets the need',{t:'y',fs:13}),P('wp',{c:'y'})]),
 S(1,[P('q',{v:'Hunger',t:'ok'}),L('r2',215,116,'meets the need',{t:'y',fs:13}),P('fq',{c:'y'})]),
 S(3,[opt('x',40,200,'Q = Satiated',{t:'bad',m:'x'}),L('xl',300,220,'that is the result, not the need',{t:'bad'})]),
 S(2,[L('ans',260,270,'A)  P = Thirst; Q = Hunger',{t:'ok',fs:15})],'A')]});

/* 8 */DGV.push({title:'GATE 2024: intensity chain dry → arid → parched',H:320,code:['→ = increasing intensity','dry → arid → parched  (thoda → zyada → bilkul sukha)','diet → fast → ___  (kam khana → na khana → ?)','starve ✓   feast ✗ (opposite)   reject/deny ✗ (meaning)'],steps:[
 S(1,[chip('a0',30,40,'dry'),chip('a1',180,40,'arid'),chip('a2',340,40,'parched'),A('e0','a0','a1',{hz:1}),A('e1','a1','a2',{hz:1}),K('k1',30,440,100,'mild → strong',{t:'y'})]),
 S(2,[chip('b0',30,150,'diet'),chip('b1',180,150,'fast'),B('b2',340,150,'?',{t:'gh',w:100,h:32}),A('f0','b0','b1',{hz:1}),A('f1','b1','b2',{hz:1})]),
 S(3,[opt('o0',30,240,'starve',{t:'ok'}),opt('o1',150,240,'feast',{t:'bad'}),opt('o2',260,240,'reject',{t:'bad'}),opt('o3',380,240,'deny',{t:'bad'})]),
 S(3,[P('o1',{m:'x',sh:1}),L('l1',187,296,'opposite',{t:'bad'}),L('l2',360,296,'different meaning',{t:'bad'})]),
 S(3,[P('b2',{v:'starve',t:'ok'}),P('o0',{m:'ok'}),P('f1',{c:'ok'})],'starve')]});

/* 9 */{const O=[['agnostic','unsure about God'],['antagonist','opponent ✓'],['arsonist','sets fires'],['anarchist','against government']];
DGV.push({title:'GATE 2026: antonym of protagonist',H:320,code:['protagonist = main character / supporter of a cause','antonym = the opposite role: the opponent','look-alike words are traps (same sound, other meaning)'],steps:[
 S(0,[chip('p',190,20,'protagonist'),L('pm',250,78,'main character / supporter',{t:'b'})]),
 S(1,O.map((o,i)=>opt('o'+i,40,110+i*48,o[0],{w:140}))),
 S(2,O.map((o,i)=>[L('m'+i,200,132+i*48,o[1],{an:'start',t:i===1?'ok':''}),P('o'+i,{t:i===1?'ok':'bad',m:i===1?'ok':'x'})]),'antagonist')]})}

/* 10 */DGV.push({title:'GATE 2026: Expedite, Hasten, Hurry, ___',H:280,code:['Common meaning of all three: speed something up','Pick the option with the SAME meaning','Accelerate ✓   Retard = slow down ✗'],steps:[
 S(0,[chip('a',30,30,'Expedite'),chip('b',180,30,'Hasten'),chip('c',310,30,'Hurry'),B('d',420,30,'?',{t:'gh',w:70,h:32,fs:14})]),
 S(0,[K('k',30,410,82,'all mean: speed up',{t:'y'})]),
 S(1,[opt('o0',30,150,'Accelerate'),opt('o1',170,150,'Retard'),opt('o2',280,150,'Provide'),opt('o3',390,150,'Disable')]),
 S(2,[P('o0',{t:'ok',m:'ok'}),P('o1',{t:'bad',m:'x'}),P('o2',{dm:1}),P('o3',{dm:1}),L('r',220,220,'slow down = opposite',{t:'bad'})]),
 S(2,[P('d',{v:'Accelerate',w:tw('Accelerate',14),x:340,y:96,t:'ok'})],'Accelerate')]});

/* 11 */DGV.push({title:'GATE 2025: Rehman\'s ___ never wavered',H:320,code:['Despite his initial hesitation, Rehman\'s ___','to contribute to the success of the project never wavered.','"Despite" → contrast with hesitation','"never wavered" → firm, positive noun needed → resolve'],steps:[
 S(0,sent('w',['Despite','his initial hesitation,','Rehman\'s','_______','to contribute …','never wavered.'],20,24)),
 S(2,[P('w0',{t:'hi'}),P('w1',{dm:1})]),
 S(3,[P('w5',{t:'hi'}),L('cl',260,138,'clue: firm, unchanging determination',{t:'b'})]),
 S(3,[opt('o0',20,180,'ambivalence'),opt('o1',160,180,'satisfaction'),opt('o2',310,180,'resolve'),opt('o3',410,180,'revolve')]),
 S(3,[P('o0',{t:'bad',m:'x'}),P('o1',{t:'bad',m:'x'}),P('o3',{t:'bad',m:'x'}),P('o2',{t:'ok',m:'ok'}),L('e0',80,240,'= dvidha',{t:'bad'}),L('e3',450,240,'= ghoomna',{t:'bad'}),P('w3',{v:'resolve',t:'ok'})],'resolve')]});

/* 12 */DGV.push({title:'GATE 2025: myopic = ?',H:300,code:['… was considered myopic because it sacrificed','long-term stability to accommodate short-term gains.','sentence itself explains: only short-term thinking','myopic = shortsighted   (visionary is the opposite)'],steps:[
 S(0,[opt('l',30,40,'long-term stability',{t:'bad'}),opt('s',300,40,'short-term gains',{t:'hi'}),A('ls','l','s',{hz:1,c:'y'}),L('sc',250,36,'traded',{t:'y'})]),
 S(2,[L('m',260,120,'myopic = sees only what is near',{t:'b',fs:15})]),
 S(3,[opt('o0',30,170,'visionary'),opt('o1',160,170,'shortsighted'),opt('o2',310,170,'progressive'),opt('o3',30,220,'innovative')]),
 S(3,[P('o1',{t:'ok',m:'ok'}),P('o0',{t:'bad',m:'x'}),P('o2',{dm:1}),P('o3',{dm:1}),L('op',250,244,'visionary = opposite',{t:'bad'})],'shortsighted')]});

/* 13 */DGV.push({title:'GATE 2026 RC: P and Q (Combinatorics passage)',H:330,code:['Passage: counting is SOMETIMES used in modeling physical phenomena','… probabilities assigned → average values computed','P: Combinatorics is ALWAYS invoked …','Q: SOME phenomena: probabilities → averages','extreme word not in passage → False; matches a line → True'],steps:[
 S(0,[G('g',16,14,488,110,'passage',{lt:1}),opt('p1',30,42,'1  "sometimes used in modeling"',{t:'fr'}),opt('p2',30,82,'2  "probabilities → average values"',{t:'fr'})]),
 S(2,[opt('P',30,150,'P: "always invoked"',{w:240})]),
 S(2,[P('P',{t:'bad',m:'x',sh:1}),P('p1',{t:'hi'}),L('pf',30,206,'line 1 says sometimes, P says always → False',{t:'bad',an:'start'})]),
 S(3,[P('p1',{t:'fr'}),opt('Q',30,236,'Q: "some … probabilities → averages"',{w:340})]),
 S(4,[P('Q',{t:'ok',m:'ok'}),P('p2',{t:'ok'}),L('qt',30,294,'same as line 2 → True',{t:'ok',an:'start'})],'B) P False, Q True')]});

BVD.add("ga-verbal",[["Grammar", 0, 5], ["Vocabulary & analogy", 5, 12], ["Reading comprehension", 12, 13]],DGV);
})(BVD.h);
