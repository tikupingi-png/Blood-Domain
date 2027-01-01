/* node tools/test.js : plays the game without a screen */
global.window=global;global.localStorage={d:{},setItem(k,v){this.d[k]=String(v);},getItem(k){return k in this.d?this.d[k]:null;},removeItem(k){delete this.d[k];}};
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
for(const f of ['data','core','fight','story','childhood','september','shibuya','events','family','tools'])require('../js/'+f+'.js');BD.rnd=rnd;
const SLOPPY=process.argv[4];let n=0;const ok=(c,m)=>{n++;if(!c){console.error('FAIL',m);process.exitCode=1;}};
/* structure: every way leads somewhere, every node can be reached, every text can be said */
const reach={};
for(const id in BD.SCENES){const s=BD.SCENES[id],N=s.nodes;for(const k in N){if(k==='_')continue;ok(N[k].c.length,id+'/'+k+' has no choice');if(N[k].who)ok(BD.WHO[N[k].who],id+' who '+N[k].who);
  for(const c of N[k].c)for(const t of [c.to,c.lose])if(t)ok(t==='end'||N[t],id+'/'+k+' -> '+t);}
  const seen={},go=k=>{if(k==='end'||seen[k]||!N[k])return;seen[k]=1;N[k].c.forEach(c=>{go(c.to);if(c.lose)go(c.lose);});};go(N._);if(s.m){ok(N.f&&N.z,id+' is a field without f or z');go('z');}for(const k in N)if(k!=='_')ok(seen[k],id+'/'+k+' unreachable');}
for(const w in BD.WHO)(BD.WHO[w].talk||[]).forEach(s=>ok(BD.SCENES[s],s));
for(const c in BD.CLANS)if(c!=='none')ok(BD.SCENES['o_'+c],'opening '+c);
for(const c in BD.CLANS){const p=BD.techOdds(c).reduce((a,x)=>a+x.p,0);ok(Math.abs(p-1)<1e-9,'odds '+c);}
ok(BD.techOdds('gojo').find(x=>x.id==='limitless').p>.4,'Limitless with the Gojō');ok(BD.techOdds('none').find(x=>x.id==='limitless').p<.03,'Limitless without a clan');
for(const c in BD.CLANS)ok((BD.sixOdds(c)>0)===(c==='gojo'),'six eyes '+c);
const TU={};function fight(id,o){const F=BD.FIGHT,f=F.start(id,o);let g=0;while(!f.over&&g++<200){const a=SLOPPY&&rnd()<.45?['strike','guard','dodge','a'][rnd()*4|0]:F.auto(f);const fl=a==='strike'&&F.spark(f)&&rnd()<.5;if(/^tool:/.test(a)){TU[a]=(TU[a]||0)+1;}const r=F.act(a,{flash:fl});if(!r.length&&SLOPPY){F.act('strike');continue;}ok(r.length,'empty turn '+a+' '+id);ok(isFinite(f.p.hp)&&isFinite(f.q.hp)&&f.p.ce>=0,'numbers');}ok(f.over,'endless '+id);return f;}
/* the rare things have to be possible: from these flags, with every fight won, some way leads there */
function can(id,flags,want,kin){let hit=0;for(let i=0;i<500&&!hit;i++){BD.newLife({side:i%2?'curse':'sorcerer',name:'T',sex:'m',clan:kin&&BD.KIN[kin].clan||'none',tech:'',kin});const G=BD.G;delete G.child;delete G.asleep;G.tech='blood';flags.forEach(f=>G.f[f]=1);BD.start(id);let g=0;while(G.cur&&G.cur.s===id&&g++<80){const v=BD.scene(),c=v.ch[rnd()*v.ch.length|0];BD.choose(c.i,c.fight?'win':null);}ok(g<80,id+' ends');hit=G.f[want]||0;}ok(hit,want+' can be reached in '+id);}
can('k_junpei',[],'nagi','junpei');can('cinema',['nagi'],'junpeisaved','junpei');can('shib45',['twins'],'twinssaved');can('shib45',['twins','getoend'],'twinssaved');can('y14',['getosweet'],'getoend');can('y14',['getoheard'],'getoend');can('open',['getoend'],'getohand');can('open',[],'getohand','geto');can('shin2',['getohand'],'getofree');can('shin2',['chosoknows'],'chososaved');can('rings',['brothers'],'chosoknows');can('zenin',[],'maisaved');can('bath',['dog'],'megumidog');can('bath',[],'yukibook');can('shin1',['megumidog','yukibook'],'gojosaved');can('shin1',['megumidog','gojotalk'],'gojosaved');can('shib4',[],'nanamisaved','nanami');can('court',[],'confessed');
for(const t in BD.TOOLS){const T=BD.TOOLS[t];ok(T.n&&T.d&&T.c&&T.up&&T.m,'tool '+t);ok(T.yen||Object.values(BD.SCENES).some(s=>Object.values(s.nodes).some(n=>n.c&&n.c.some(c=>c.fx.includes('tool:'+t)))),'a way to '+t);}
for(const f in BD.FOES){const r=BD.FOES[f].rule;ok(!r||r.n&&r.d,'rule '+f);}
/* the tools of the series can be earned */
for(const [t,sc] of [['rope','rings'],['dragon','zenin'],['cloud','prep']]){let hit=0;for(let i=0;i<1500&&!hit;i++){BD.newLife({side:i%2?'curse':'sorcerer',name:'T',sex:'m',clan:'none',tech:''});const G=BD.G;delete G.child;delete G.asleep;G.tech='blood';G.week=26;BD.start(sc);let g=0;while(G.cur&&G.cur.s===sc&&g++<80){const v=BD.scene(),c=v.ch[rnd()*v.ch.length|0];BD.choose(c.i,c.fight?'win':null);}hit=BD.owns(t)&&G.side;}ok(hit,'nobody can earn '+t);}
/* every tool does what it says */
{const F=BD.FIGHT,go=(t,id,w)=>{BD.newLife({side:'sorcerer',name:'T',sex:'m',clan:'none',tech:''});const G=BD.G;delete G.child;delete G.asleep;G.tech='ratio';G.lv=12;G.stats.body=12;BD.getTool(t);const f=F.start(id,{floor:1});f.plan=w;return f;};let f;
f=go('nail','mahito','tech');F.act('tool:nail');ok(f.p.hp===f.p.max&&f.pinned,'nail');
f=go('bell','mahito','tech');F.act('tool:bell');ok(f.plan==='heavy'&&f.n===1&&f.p.hp===f.p.max,'bell');ok(!F.act('tool:bell').length,'bell once');
f=go('umbrella','mahito','tech');F.act('tool:umbrella');ok(f.p.hp===f.p.max&&f.q.hp<f.q.max&&!F.act('tool:umbrella').length,'umbrella');
f=go('ladle','gum','guard');f.p.hp=10;F.act('tool:ladle');ok(f.p.hp>25,'ladle');
f=go('scales','door','guard');F.act('tool:scales');ok(f.q.max-f.q.hp>=3*Math.floor(f.p.max/8)&&!f.plate,'scales');
f=go('clock','gum','guard');F.act('guard');f.plan='guard';F.act('guard');f.p.hp=5;F.act('tool:clock');ok(f.p.hp===f.p.max,'clock');
f=go('stop','sukuna','quick');F.act('tool:stop');ok(f.q.lock===3&&!F.rule(f,'learn'),'stop');
f=go('rope','door','guard');F.act('tool:rope');ok(!f.plate&&BD.G.tl.rope.left===5,'rope');BD.G.tl.rope.left=1;f.t.rope.cd=0;F.act('tool:rope');ok(!BD.owns('rope')&&!BD.G.hold.length,'rope is used up');
f=go('dragon','gum','heavy');ok(!F.act('tool:dragon').length,'dragon empty');F.act('guard');ok(f.store>0,'dragon stores');
f=go('cloud','gum','guard');F.act('tool:cloud');ok(f.q.hp<f.q.max,'cloud');
f=go('nail','mahito','guard');f.q.lock=0;F.act('strike');let h=f.q.hp;f.plan='quick';F.act('strike');const d2=h-f.q.hp;BD.FOES.mahito.rule.k='x';f=go('nail','mahito','guard');F.act('strike');h=f.q.hp;f.plan='quick';F.act('strike');ok(h-f.q.hp>d2*1.3,'learn');BD.FOES.mahito.rule.k='learn';}
const st={};let ends=0;
function play(){let g=0;while(BD.G.cur&&g++<200){const v=BD.scene();ok(v.x.length,'no text '+v.s.id+'/'+v.n);ok(v.ch.length,'no way on '+v.s.id+'/'+v.n);if(!v.ch.length)return;v.x.concat(v.ch.map(c=>c.t)).forEach(t=>ok(!/[{}\[\]|]|undefined|NaN/.test(t),v.s.id+': '+t));
  const c=v.ch[rnd()*v.ch.length|0];let r=BD.choose(c.i);if(r.fight){const f=fight(r.fight,{fear:v.s.fear,floor:v.s.event?.75:0});const k=(v.s.event?'EVENT ':'')+r.fight;st[k]=st[k]||[0,0,0];st[k][0]++;st[k][1]+=f.over==='win';st[k][2]+=f.n;r=BD.choose(c.i,f.over);}ok(r,'choice');ok(!/[{}\[\]|]|undefined/.test(r.r||''),r.r);if(r.end)ends++;}ok(g<200,'endless scene');}
const KN=Object.keys(BD.KIN);for(const k of KN){const p=BD.kinOdds().find(x=>x.id===k);ok(p&&p.p>0,'kin odds '+k);if(k!=='nobody'){ok(BD.CLANS[BD.KIN[k].clan],'kin clan '+k);ok(BD.WHO[k]&&BD.SCENES[BD.WHO[k].kt]&&BD.SCENES['c_'+k],'kin scenes '+k);}}
const yn=[],out={},wo=[],lv=[],by={},su={};
for(let life=0;life<+(process.argv[2]||100);life++){const clans=Object.keys(BD.CLANS),techs=Object.keys(BD.TECHS),kn=BD.KIN[KN[life%26]],clan=kn&&kn.clan||clans[life%clans.length],tech=techs[(life*5+life/12|0)%techs.length];
  BD.newLife({side:life%4===3?'curse':'sorcerer',name:'Test<b>',sex:life%2?'f':'m',clan,tech:life%3?tech:'',six:life%10===9,rolls:3,kin:KN[life%26]});
  if(life%5===4){BD.skip();ok(BD.G.cur.s==='wake','skip to the awakening');}
  let yg=0;while((BD.G.child||BD.G.cur)&&yg++<60){if(BD.G.child&&BD.G.child.reveal){ok(BD.G.asleep,'asleep');if(life%3===0){BD.again();ok(BD.G.rolls===2,'roll again');}const want=BD.G.child.reveal;BD.accept();ok(BD.G.tech===want&&!BD.G.asleep,'awake');if(life%5===4&&life%2){play();BD.skip();ok(!BD.G.child,'skip to 2018');}}else if(BD.G.cur)play();else BD.nextYear();}
  {const G=BD.G,q=G.f;ok(!G.child&&q.awake===1&&q.mio===1,'childhood finished');ok((q.miogone||0)+(q.mioforgot||0)+(q.tunegone||0)===1,'exactly one loss');ok(G.marks.length===17+(G.kin?1:0),'marks '+G.marks.length);ok(!G.asleep,'awake');['body','energy','control'].forEach(k=>su[k]=(su[k]||0)+G.stats[k]/100);}
  const w0=st['EVENT guard']?st['EVENT guard'][1]:0;let stop=0,g=0;
  while(!stop&&g++<200){const G=BD.G;for(const id of ['b1','t_b','e1','t_p','b3','t_c','e2','t_m','t_d','b2','f1','f2','e3','e4','b4','e5','e6','f3'])BD.buy(id);
    for(const t of Object.keys(BD.TOOLS))if(BD.buyTool(t)&&rnd()<.5){BD.hold(t);if(!G.hold.includes(t))BD.hold(t);}for(const t of ['rope','dragon','cloud'])if(BD.owns(t)&&!G.hold.includes(t))BD.hold(t);ok(G.hold.length<=3&&G.hold.every(BD.owns),'carrying');yn.push(G.yen);
    while(G.act>0){const j=BD.jobs(),x=rnd();if(G.hp<.5)BD.rest();else if(x<.45&&j.length){G.act--;BD.start(j[0]);play();}else if(x<.6){const p=BD.patrol();G.act--;fight(p.foe,p);}else if(x<.8)BD.train(['body','energy','control'][rnd()*3|0]);else{const p=BD.people().filter(q=>q.s);if(p.length){G.act--;BD.start(p[0].s);play();}else BD.hang(BD.people()[0].id);}}
    const r=BD.nextWeek();if(r==='stop')stop=1;else if(BD.G.cur)play();
    BD.save();const before=JSON.stringify(BD.G);BD.G=null;ok(BD.load()&&JSON.stringify(BD.G)===before,'save');}
  const w1=st['EVENT guard']?st['EVENT guard'][1]:0;const T=BD.G.tech;by[T]=by[T]||[0,0];by[T][0]++;by[T][1]+=w1>w0;for(const s of ['tokita','laundry','detention','bridge','rings','zenin','court','colonies','bath','open','prep','shin1','shin2','shin3','newyear',...(BD.G.kin==='junpei'?[]:['film1']),'mio1','mei1','haru1','exam','cinema','goodwill','costume','shibuya','shib2','shib3','shib4','shib5','shib6','after'])ok(BD.G.done[s],s+' happened');
  lv.push(BD.G.lv);ok(BD.G.done.sendai,'event reached');['gorodead','suzudeaf','mentordead','mentorsaved','nanamisaved','nanamidead','thirtyone',...BD.CHANGES.map(c=>c[0])].forEach(k=>out[k]=(out[k]||0)+(BD.G.f[k]?1:0));out.ppl=(out.ppl||0)+BD.G.ppl/100;wo.push(BD.G.act+'|'+BD.jobs().length);const id=['b1','t_b'].find(i=>BD.G.nodes[i]&&!BD.canBack(i));ok(BD.changes().length>1,'nothing changed');for(const [a,b] of [['gojosaved','gojodead'],['maisaved','maidead'],['chososaved','chosodead'],['nanamisaved','nanamidead'],['twinssaved','twinsdead'],['junpeisaved','junpeidead']])ok(!(BD.G.f[a]&&BD.G.f[b]),a+' and '+b);if(id){const p=BD.G.pts;BD.back(id);ok(BD.G.pts>p&&!BD.G.nodes[id],'refund');}
  const w=BD.endLife();ok(w.rolls>=0&&w.rolls<=3,'rolls');}
console.log(process.exitCode?'NOT OK':'OK',n,'checks,',ends,'scenes played, level at the end',(lv.reduce((a,b)=>a+b)/lv.length).toFixed(1));
if(process.argv[3]){console.log('Out of 100 lives:',JSON.stringify(out));yn.sort((a,b)=>a-b);console.log('yen, median and most',yn[yn.length/2|0],yn[yn.length-1]);console.log('tools used',JSON.stringify(TU));console.log('at fifteen, on average',su);for(const k in st)console.log(k.padEnd(16),'fights',st[k][0],'won',Math.round(100*st[k][1]/st[k][0])+'%','rounds',(st[k][2]/st[k][0]).toFixed(1));console.log('Lifeguard beaten by technique:',Object.keys(by).map(k=>k+' '+by[k][1]+'/'+by[k][0]).join(', '));}
