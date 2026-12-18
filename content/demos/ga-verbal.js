/* demos for ga-verbal */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Grammar",0,5],["Vocabulary & analogy",5,12],["Reading comprehension",12,13],["Day 4 revisit",13,24],["Day 8 revisit",24,34]] */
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

/* ===== Day 4 revisit ===== */
/* 14 */DGV.push({title:'GATE 2017: do past actions ka order (wished)',H:300,code:['After Rajendra Chola returned from his voyage …','he ___ to visit the temple in Thanjavur.','pehle hua: returned   →   baad me: wished (simple past)','had wished = ichha return se PEHLE thi  → order ulta ✗'],steps:[
 S(0,[K('tl',30,490,150,'past timeline',{t:'y'}),opt('e1',40,90,'1. returned',{t:'fr'}),B('e2',300,90,'2. ?',{t:'gh',w:140,h:32,fs:14})]),
 S(2,[A('a12','e1','e2',{hz:1,c:'y'}),L('af',220,82,'after',{t:'y'})]),
 S(2,[opt('o0',20,190,'was wishing'),opt('o1',150,190,'is wishing'),opt('o2',270,190,'wished'),opt('o3',370,190,'had wished')]),
 S(3,[P('o3',{t:'bad',m:'x',sh:1}),L('l3',380,250,'= before return',{t:'bad'}),P('o1',{t:'bad',m:'x'}),P('o0',{dm:1})]),
 S(2,[P('o2',{t:'ok',m:'ok'}),P('e2',{v:'2. wished',t:'ok'})],'wished')]});

/* 15 */{const R=[['during, for','✗','✓'],['for, since','✗','✗'],['for, in','✗','✗'],['within, for','✓','✓']];
DGV.push({title:'GATE 2020: within / for / since',H:330,code:['Raman is confident of speaking English ___ six months','as he has been practising regularly ___ the last three weeks.','blank 1: future limit → within','blank 2: duration (three weeks) → for   (since + point of time)'],steps:[
 S(0,[B('h0',40,16,'option',{t:'hd',w:160,h:28}),B('h1',216,16,'blank 1',{t:'hd',w:120,h:28}),B('h2',352,16,'blank 2',{t:'hd',w:120,h:28}),...R.map((r,i)=>B('r'+i,40,56+i*46,r[0],{w:160,h:36,fs:14}))]),
 S(2,R.map((r,i)=>B('x'+i,216,56+i*46,r[1],{w:120,h:36,t:r[1]==='✓'?'ok':'bad'}))),
 S(3,R.map((r,i)=>B('y'+i,352,56+i*46,r[2],{w:120,h:36,t:r[2]==='✓'?'ok':'bad'}))),
 S(3,[P('r3',{t:'ok',m:'ok'}),L('f',260,262,'for + duration · since + point · within + limit',{t:'b'})],'within, for')]})}

/* 16 */DGV.push({title:'Conditionals: GATE 2014 (had known, could have)',H:350,code:['Type 1: If + present,  will + V1      (ho sakta hai)','Type 2: If + past,     would + V1     (abhi unreal)','Type 3: If + had V3,   would/could have V3  (past unreal)','"she did not know → experiment nahi hua" = Type 3'],steps:[
 S(0,[opt('t1',20,30,'If she knows, she will do',{w:340,fs:13}),L('l1',372,50,'Type 1',{an:'start'})]),
 S(1,[opt('t2',20,80,'If she knew, she would do',{w:340,fs:13}),L('l2',372,100,'Type 2',{an:'start'})]),
 S(2,[opt('t3',20,130,'If she had known, she could have done',{w:340,fs:13,t:'hi'}),L('l3',372,150,'Type 3',{an:'start',t:'b'})]),
 S(3,[P('t1',{dm:1}),P('t2',{dm:1}),opt('o0',20,200,'knows, will have',{t:'bad',m:'x'}),opt('o1',250,200,'knew, had',{t:'bad',m:'x'}),opt('o2',20,250,'had known, could have',{t:'ok',m:'ok'}),opt('o3',20,298,'should have known, would have',{t:'bad',m:'x'})],'had known, could have')]});

/* 17 */DGV.push({title:'GATE 2016: until ke baad "not" nahi',H:330,code:['I will not leave … until the minister ___ me.','"until" already ends the negative "will not leave"','until + does not  = double negative  ✗','subject "the minister" singular → meets'],steps:[
 S(0,sent('w',['I will not leave','the place','until','the minister','____','me.'],20,24)),
 S(1,[P('w0',{t:'hi'}),P('w2',{t:'hi'}),L('n',260,134,'negative + until = "jab tak ... nahi"',{t:'b'})]),
 S(2,[opt('o0',20,156,'A) does not meet',{w:220}),opt('o1',260,156,'B) doesn\'t meet',{w:220})]),
 S(2,[P('o0',{t:'bad',m:'x',sh:1}),P('o1',{t:'bad',m:'x',sh:1}),L('dn',260,216,'double negative: meaning ulta',{t:'bad'})]),
 S(3,[opt('o2',20,238,'C) meet',{w:220,t:'bad',m:'x'}),opt('o3',260,238,'D) meets',{w:220,t:'ok',m:'ok'}),L('sv',140,298,'plural verb ✗',{t:'bad'}),P('w4',{v:'meets',t:'ok'})],'D) meets')]});

/* 18 */DGV.push({title:'Subject chhupa hai: The quality of the mangoes …',H:280,code:['The quality of the mangoes supplied by the two vendors ___ not up to the mark.','beech ka "of ... vendors" phrase hatao','asli subject = quality (singular) → was'],steps:[
 S(0,sent('w',['The quality','of the mangoes','supplied by','the two vendors','____','not up to the mark.'],20,30)),
 S(1,[P('w1',{dm:1}),P('w2',{dm:1}),P('w3',{dm:1}),L('d',300,140,'sirf description (ignore)',{})]),
 S(2,[P('w0',{t:'hi'}),L('s',90,140,'subject: singular',{t:'b'})]),
 S(2,[P('w4',{v:'was',t:'ok',m:'ok'}),L('x',260,210,'"were" ✗  (mangoes subject nahi hai)',{t:'bad'})],'was')]});

/* 19 */DGV.push({title:'GATE 2016: odd one out (mock, deride, praise, jeer)',H:290,code:['har word ka meaning ek line me','teen ka common meaning = mazaak udaana (ridicule)','jo group me nahi = odd one'],steps:[
 S(0,[chip('a',30,40,'mock'),chip('b',150,40,'deride'),chip('c',280,40,'praise'),chip('d',400,40,'jeer')]),
 S(1,[P('a',{t:'chip hi'}),P('b',{t:'chip hi'}),P('d',{t:'chip hi'}),G('g',20,110,480,60,'ridicule (mazaak udaana)',{lt:1}),opt('m1',40,130,'mock'),opt('m2',150,130,'deride'),opt('m3',270,130,'jeer')]),
 S(2,[P('c',{t:'chip ok',m:'ok'}),L('c2',310,220,'praise = taareef (ulta)',{t:'ok',fs:15})],'praise')]});

/* 20 */{const O=[['Adult : Orthopaedist','haddi ka doctor (organ)'],['Females : Gynaecologist','logon ke group ka doctor ✓'],['Kidney : Nephrologist','organ ka doctor'],['Skin : Dermatologist','organ ka doctor']];
DGV.push({title:'GATE 2015: Children : Pediatrician',H:330,code:['rishta: pediatrician = ek GROUP OF PEOPLE (children) ka doctor','do options "X ka doctor" lagte hain → rishta aur specific karo','organ ka doctor ≠ logon ke group ka doctor'],steps:[
 S(0,[chip('a',40,20,'Children'),chip('b',300,20,'Pediatrician'),A('ab','a','b',{hz:1}),L('r',220,16,'doctor for group',{t:'y',fs:13})]),
 S(1,O.map((o,i)=>opt('o'+i,30,90+i*50,o[0],{w:210}))),
 S(2,O.map((o,i)=>[L('m'+i,260,113+i*50,o[1],{an:'start',t:i===1?'ok':'bad'}),P('o'+i,{t:i===1?'ok':'bad',m:i===1?'ok':'x'})]),'Females : Gynaecologist')]})}

/* 21 */DGV.push({title:'Para-jumble: opening + pronoun links (QSPR)',H:340,code:['Opening: naya topic, koi pronoun/"this"/"such" nahi','"Such bats" → bat ka zikr pehle chahiye','"This discovery" → discovery ke baad','"As a result" → natija, last'],steps:[
 S(0,[opt('Q',20,20,'Q: In 2019 researchers found the virus in a bat …',{w:470,fs:13}),opt('P',20,64,'P: This discovery forced scientists to rethink …',{w:470,fs:13}),opt('R',20,108,'R: As a result, the old idea … was dropped.',{w:470,fs:13}),opt('S',20,152,'S: Such bats had never been studied …',{w:470,fs:13})]),
 S(0,[P('Q',{t:'ok'}),P('P',{t:'fr'}),P('S',{t:'fr'}),L('op',260,212,'opening = Q (P, S me "This / Such")',{t:'b'})]),
 S(1,[B('s1',40,240,'Q',{w:60,h:36,t:'ok'}),B('s2',140,240,'S',{w:60,h:36,t:'hi'}),A('q2','s1','s2',{hz:1,c:'y'})]),
 S(2,[B('s3',240,240,'P',{w:60,h:36,t:'hi'}),A('q3','s2','s3',{hz:1,c:'y'})]),
 S(3,[B('s4',340,240,'R',{w:60,h:36,t:'hi'}),A('q4','s3','s4',{hz:1,c:'y'}),L('ans',260,316,'Q S P R',{t:'ok',fs:18})],'QSPR')]});

/* 22 */{const O=[['A: strategies abhi available','passage: future me ✗','bad'],['B: illnesses ka genetic basis','ulta karo → argument toot gaya','ok'],['C: ALL diseases genes se','over-claim, zaroori nahi','bad'],['D: genetics ONLY field','over-claim','bad']];
DGV.push({title:'GATE 2014: assumption = negation test',H:340,code:['Claim: genetic roots confirm honge → gene therapy se bimari mitegi','Assumption = bina kahe maani hui zaroori baat','Test: option ko ULTA karo; argument toote → wahi assumption'],steps:[
 S(0,[G('g',16,12,488,58,'argument',{lt:1}),L('c',260,54,'genetic roots → eradicate via gene therapy',{t:'b'})]),
 S(1,O.map((o,i)=>opt('o'+i,20,90+i*58,o[0],{w:236,fs:12}))),
 S(2,O.map((o,i)=>[L('n'+i,270,112+i*58,o[1],{an:'start',t:o[2]}),P('o'+i,{t:o[2],m:o[2]==='ok'?'ok':'x'})]),'B')]})}

/* 23 */{const R=[['(i) already successful','"will continue to elude"','F'],['(ii) temperament sudhaare','"lack of temperament"','T'],['(iii) good starts waste','"wicket after foundation"','T'],['(iv) skill → guarantee','skills pehle se hain','F']];
DGV.push({title:'GATE 2015: (i)–(iv) inference table',H:330,code:['har statement ke liye passage ki line dhoondho','line support kare → T, ulta ya over-claim → F','phir option match karo'],steps:[
 S(0,[B('h0',12,14,'statement',{t:'hd',w:190,h:28}),B('h1',210,14,'passage line',{t:'hd',w:226,h:28}),B('h2',446,14,'T/F',{t:'hd',w:58,h:28}),...R.map((r,i)=>B('s'+i,12,52+i*48,r[0],{w:190,h:38,fs:11}))]),
 ...R.map((r,i)=>S(1,[B('l'+i,210,52+i*48,r[1],{w:226,h:38,fs:11,t:'fr'}),B('v'+i,446,52+i*48,r[2],{w:58,h:38,t:r[2]==='T'?'ok':'bad'})])),
 S(2,[L('a',260,270,'(ii) and (iii)  →  option B',{t:'ok',fs:16})],'(ii) and (iii)')]})}

/* 24 */DGV.push({title:'GATE 2016: code words (relftaga = carefree)',H:330,code:['relftaga = carefree, otaga = careful, fertaga = careless','common: taga = care (code me AAKHIR me, English me SHURU me)','code = (doosra English hissa) + taga','aftercare = after + care → yahan care doosra hai → taga + (after)'],steps:[
 S(0,[opt('c0',30,20,'relf | taga',{w:150}),opt('e0',280,20,'free | care',{w:150}),opt('c1',30,64,'o | taga',{w:150}),opt('e1',280,64,'ful | care',{w:150}),opt('c2',30,108,'fer | taga',{w:150}),opt('e2',280,108,'less | care',{w:150})]),
 S(1,[P('c0',{t:'hi'}),P('c1',{t:'hi'}),P('c2',{t:'hi'}),L('t',260,176,'taga = care, order ulta',{t:'b'})]),
 S(3,[opt('af',150,200,'after | care  →  taga | ?',{w:220,t:'fr'})]),
 S(3,[opt('o0',20,260,'zentaga',{dm:1}),opt('o1',140,260,'tagafer',{t:'bad',m:'x'}),opt('o2',260,260,'tagazen',{t:'ok',m:'ok'}),opt('o3',380,260,'relffer',{dm:1}),L('fr',180,316,'fer = less ✗',{t:'bad'})],'tagazen')]});

/* ===== Day 8 revisit ===== */
/* 25 */{const R=[['neither','nor','GATE ECE 2022'],['either','or',''],['not only','but also','GATE ECE 2020'],['no sooner','than',''],['hardly / scarcely','when','']];
DGV.push({title:'Conjunction ke jode: tootne nahi chahiye',H:290,code:['pehla hissa dikhe → doosra fix hai','Mr. X speaks neither Japanese nor Chinese.','not only of theft but also of conspiracy','No sooner had ... than ...'],steps:[
 S(0,R.map((r,i)=>opt('a'+i,40,16+i*52,r[0],{w:170,t:'fr'}))),
 ...R.slice(0,4).map((r,i)=>S(Math.min(i+(i?0:1),3),[opt('b'+i,270,16+i*52,r[1],{w:120,t:'ok'}),A('e'+i,'a'+i,'b'+i,{hz:1,c:'y'}),r[2]?L('s'+i,400,38+i*52,r[2],{an:'start',fs:12}):null],r[0]+' … '+r[1])),
 S(3,[opt('b4',270,224,'when',{w:120,t:'ok'}),A('e4','a4','b4',{hz:1,c:'y'}),L('z',260,278,'hardly ... than ✗,  no sooner ... when ✗',{t:'bad'})],'hardly … when')]})}

/* 26 */DGV.push({title:'GATE EE 2023: direct → indirect speech',H:310,code:['Rafi told Mary, "I am thinking of watching a film this weekend."','told = past → tense ek step peeche','I → he,  this → that','am thinking → was thinking'],steps:[
 S(0,sent('w',['"I','am thinking','of watching','a film','this','weekend."'],10,24,{gap:4,fs:12})),
 S(2,[P('w0',{t:'hi'}),B('n0',20,100,'he',{w:50,h:34,fs:14,t:'ok'}),A('a0','w0','n0',{v:1,c:'y'})],'he …'),
 S([1,3],[P('w1',{t:'hi'}),B('n1',84,100,'was thinking',{w:118,h:34,fs:14,t:'ok'}),A('a1','w1','n1',{v:1,c:'y'})],'he was thinking …'),
 S(2,[P('w4',{t:'hi'}),B('n4',400,100,'that',{w:60,h:34,fs:14,t:'ok'}),A('a4','w4','n4',{c:'y'})],'… that weekend'),
 S(3,[opt('o0',20,180,'thought',{t:'bad',m:'x'}),opt('o1',120,180,'is thinking',{t:'bad',m:'x'}),opt('o2',250,180,'am thinking',{t:'bad',m:'x'}),opt('o3',380,180,'was thinking',{t:'ok',m:'ok'}),L('z',260,262,'he was thinking of watching a film that weekend',{t:'ok',fs:15})],'was thinking')]});

/* 27 */DGV.push({title:'GATE CE 2025: "along with" subject nahi badalta',H:270,code:['The President, along with the Council of Ministers, ___ to visit India','comma ke beech wala phrase hatao','The President (singular) → wishes','as well as, including, together with: same rule'],steps:[
 S(0,sent('w',['The President,','along with','the Council of Ministers,','____','to visit India.'],20,24)),
 S(1,[P('w1',{dm:1}),P('w2',{dm:1}),L('d',260,140,'extra jaankari, ignore',{})]),
 S(2,[P('w0',{t:'hi'}),L('d',260,140,'subject: The President → singular',{t:'b'})]),
 S(2,[P('w3',{v:'wishes',t:'ok',m:'ok'}),opt('o0',60,170,'wish',{t:'bad',m:'x'}),opt('o1',190,170,'will wish',{t:'bad',m:'x'}),opt('o2',330,170,'is wishing',{t:'bad',m:'x'})],'wishes'),
 S(3,[L('z',260,246,'The students as well as the instructor → are (GATE EE 2020)',{t:'b',fs:14})],'wishes')]});

/* 28 */DGV.push({title:'GATE ME 2025: It is I who am …',H:290,code:['who ka verb = antecedent ka verb','antecedent = I','I + am  (is / are nahi)','myself subject ki jagah nahi aata'],steps:[
 S(0,sent('w',['It is','I','who','____','responsible.'],60,30)),
 S(1,[P('w1',{t:'hi'}),P('w2',{t:'hi'}),A('a','w2','w1',{arcd:40,c:'y'}),L('l',220,134,'who = I',{t:'b',fs:15})],'who = I'),
 S(2,[P('w3',{v:'am',t:'ok',m:'ok'})],'am'),
 S(3,[opt('o0',30,170,'It is myself who is …',{t:'bad',m:'x',w:210}),opt('o1',270,170,'It is I who is …',{t:'bad',m:'x',w:200}),opt('o2',30,222,'It is I who are …',{t:'bad',m:'x',w:210}),opt('o3',270,222,'It is I who am …',{t:'ok',m:'ok',w:200})],'It is I who am')]});

/* 29 */DGV.push({title:'who / whom / whose: blank ke baad kya hai?',H:290,code:['blank + verb → who (subject)','blank + noun/pronoun + verb → whom (object)','blank + cheez (noun) → whose','cheez ke liye which / that'],steps:[
 S(0,[opt('a0',20,20,'The people ____ were at the demonstration',{w:360}),L('n0',394,42,'+ were (verb)',{an:'start',t:'b',fs:13})]),
 S(0,[opt('b0',20,62,'who',{w:90,t:'ok',m:'ok'}),L('s0',130,84,'GATE EE 2021',{an:'start',fs:12})],'who'),
 S(1,[opt('a1',20,112,'The people ____ we met yesterday',{w:360}),L('n1',394,134,'+ we met',{an:'start',t:'b',fs:13})]),
 S(1,[opt('b1',20,154,'whom',{w:90,t:'ok',m:'ok'})],'whom'),
 S(2,[opt('a2',20,204,'The people ____ houses were damaged',{w:360}),L('n2',394,226,'+ houses',{an:'start',t:'b',fs:13})]),
 S(2,[opt('b2',20,246,'whose',{w:90,t:'ok',m:'ok'})],'whose')]});

/* 30 */{const bar=(k,x,w,y,s,t)=>B(k,x,y,s,{w,h:36,fs:13,t});DGV.push({title:'GATE EE 2023: 65% advised, 30% attempted',H:320,code:['100 users maano','advised 65, attempted 30','best case: saare 30 advised me se','30/65 ≈ 46% < 50% → majority ne koshish NAHI ki'],steps:[
 S(0,[bar('t',10,500,20,'100 tobacco users','fr')],'100'),
 S(1,[bar('a',10,325,76,'advised 65','hi')],'65'),
 S(1,[bar('b',360,150,132,'attempted 30','')],'30'),
 S(2,[P('b',{x:10,t:'ok'}),L('m',180,156,'zyada se zyada overlap = 30',{an:'start',t:'b',fs:14})],'30 of 65'),
 S(3,[bar('c',160,175,188,'koshish nahi ≥ 35','bad'),L('r',260,256,'35 > 30 → option B pakka',{t:'ok',fs:17}),L('r2',260,290,'attempted ≠ successfully stopped (C, D ✗)',{t:'bad'})],'(B)')]})}

/* 31 */DGV.push({title:'GATE ECE 2024: Shifu para-jumble → RSPQ',H:330,code:['Opening: daava, naam pehli baar → R','"One day, when a bull" → bull aaya → S','"the bull is an illusion?" sawaal → P','jawab → Q'],steps:[
 S(0,[opt('P',20,16,'P: student: "Why do you run since the bull …?"',{w:470,fs:13}),opt('Q',20,58,'Q: Shifu: "… running away is also an illusion."',{w:470,fs:13}),opt('R',20,100,'R: Shifu once proclaimed that all life is illusion.',{w:470,fs:13}),opt('S',20,142,'S: One day, when a bull gave him chase …',{w:470,fs:13})]),
 S(0,[P('R',{t:'ok'}),B('s1',60,220,'R',{w:60,h:38,t:'ok'})],'R'),
 S(1,[P('R',{t:''}),P('S',{t:'hi'}),B('s2',170,220,'S',{w:60,h:38,t:'ok'}),A('e1','s1','s2',{hz:1,c:'y'}),L('l1',145,284,'him = Shifu',{})],'R S'),
 S(2,[P('S',{t:''}),P('P',{t:'hi'}),B('s3',280,220,'P',{w:60,h:38,t:'ok'}),A('e2','s2','s3',{hz:1,c:'y'}),L('l2',255,206,'a bull → the bull',{})],'R S P'),
 S(3,[P('P',{t:''}),P('Q',{t:'hi'}),B('s4',390,220,'Q',{w:60,h:38,t:'ok'}),A('e3','s3','s4',{hz:1,c:'y'}),L('l3',385,284,'sawaal → jawab',{}),L('z',260,316,'R S P Q',{t:'ok',fs:18})],'RSPQ')]});

/* 32 */{const R=[['(i) hardly could walk','✗'],['(ii) could barely walk','✓'],['(iii) barely could walk','✗'],['(iv) could hardly walk','✓']];DGV.push({title:'GATE ME 2021: hardly / barely kahan lagega?',H:310,code:['order: modal + hardly / barely + main verb','could  hardly  walk','hardly khud negative: "can\'t hardly" ✗'],steps:[
 S(0,[B('m0',70,30,'could',{w:100,h:40,t:'fr'}),B('m1',210,30,'hardly',{w:100,h:40,t:'hi'}),B('m2',350,30,'walk',{w:100,h:40,t:'fr'}),L('n0',120,92,'modal',{}),L('n1',260,92,'adverb',{t:'b'}),L('n2',400,92,'main verb',{})]),
 S(1,R.map((r,i)=>opt('r'+i,120,116+i*44,r[0],{w:220}))),
 S(1,R.map((r,i)=>P('r'+i,{t:r[1]==='✓'?'ok':'bad',m:r[1]==='✓'?'ok':'x'})),'(ii) and (iv)'),
 S(2,[L('z',260,302,'hardly = mushkil se,  hard = mehnat se',{t:'b'})],'(ii) and (iv)')]})}

/* 33 */{const R=[['conscious','hosh me (adjective)','bad'],['consensus','aam sahmati','bad'],['conscience','antaratma','ok'],['consent','anumati','bad']];DGV.push({title:'GATE ECE 2023: conscience, conscious, consensus, consent',H:300,code:['"I cannot support this proposal. My ___ will not permit it."','permit kaun karega? andar ki awaaz','milte-julte shabd: arth ek line me likho'],steps:[
 S(0,R.map((r,i)=>opt('a'+i,30,20+i*56,r[0],{w:130}))),
 S(2,R.map((r,i)=>L('m'+i,190,42+i*56,r[1],{an:'start',t:'b',fs:15}))),
 S(1,R.map((r,i)=>P('a'+i,{t:r[2],m:r[2]==='ok'?'ok':'x'})),'conscience'),
 S(1,[L('z',260,272,'My conscience will not permit it.',{t:'ok',fs:17})],'conscience')]})}

/* 34 */DGV.push({title:'GATE ECE 2025: intensity DECREASING → Extol',H:290,code:['Group-I: Abuse → Insult → Ridicule','direction: zyada → kam','Group-II: ___ → Praise → Appreciate','blank sabse strong taareef = Extol'],steps:[
 S(0,[B('a0',30,20,'Abuse',{w:140,h:60,fs:20,t:'bad'}),B('a1',200,26,'Insult',{w:120,h:48,fs:17}),B('a2',350,32,'Ridicule',{w:110,h:36,fs:14}),A('e0','a0','a1',{hz:1}),A('e1','a1','a2',{hz:1})]),
 S(1,[L('d',260,108,'zyada  →  kam  (ulta mat padhna)',{t:'b',fs:15})]),
 S(2,[B('b0',30,130,'?',{w:140,h:60,fs:20,t:'gh'}),B('b1',200,136,'Praise',{w:120,h:48,fs:17}),B('b2',350,142,'Appreciate',{w:110,h:36,fs:14}),A('e2','b0','b1',{hz:1}),A('e3','b1','b2',{hz:1})]),
 S(3,[P('b0',{v:'Extol',t:'ok',m:'ok'}),opt('o0',60,220,'Prize',{t:'bad',m:'x'}),opt('o1',180,220,'Appropriate',{t:'bad',m:'x'}),opt('o2',330,220,'Espouse',{t:'bad',m:'x'})],'Extol')]});

BVD.add("ga-verbal",[["Grammar", 0, 5], ["Vocabulary & analogy", 5, 12], ["Reading comprehension", 12, 13], ["Day 4 revisit", 13, 24], ["Day 8 revisit", 24, 34]],DGV);
})(BVD.h);
