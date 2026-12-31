/* node tools/test.js : plays the game without a screen */
global.window=global;global.localStorage={d:{},setItem(k,v){this.d[k]=String(v);},getItem(k){return k in this.d?this.d[k]:null;},removeItem(k){delete this.d[k];}};
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
for(const f of ['data','core','fight','story','childhood','september','shibuya'])require('../js/'+f+'.js');BD.rnd=rnd;
const SLOPPY=process.argv[4];let n=0;const ok=(c,m)=>{n++;if(!c){console.error('FAIL',m);process.exitCode=1;}};
/* structure: every way leads somewhere, every node can be reached, every text can be said */
const reach={};
for(const id in BD.SCENES){const s=BD.SCENES[id],N=s.nodes;for(const k in N){if(k==='_')continue;ok(N[k].c.length,id+'/'+k+' has no choice');if(N[k].who)ok(BD.WHO[N[k].who],id+' who '+N[k].who);
  for(const c of N[k].c)for(const t of [c.to,c.lose])if(t)ok(t==='end'||N[t],id+'/'+k+' -> '+t);}
  const seen={},go=k=>{if(k==='end'||seen[k]||!N[k])return;seen[k]=1;N[k].c.forEach(c=>{go(c.to);if(c.lose)go(c.lose);});};go(N._);for(const k in N)if(k!=='_')ok(seen[k],id+'/'+k+' unreachable');}
for(const w in BD.WHO)(BD.WHO[w].talk||[]).forEach(s=>ok(BD.SCENES[s],s));
for(const c in BD.CLANS)if(c!=='none')ok(BD.SCENES['o_'+c],'opening '+c);
for(const c in BD.CLANS){const p=BD.techOdds(c).reduce((a,x)=>a+x.p,0);ok(Math.abs(p-1)<1e-9,'odds '+c);}
ok(BD.techOdds('gojo').find(x=>x.id==='limitless').p>.4,'Limitless with the Gojō');ok(BD.techOdds('none').find(x=>x.id==='limitless').p<.03,'Limitless without a clan');
for(const c in BD.CLANS)ok((BD.sixOdds(c)>0)===(c==='gojo'),'six eyes '+c);
function fight(id,o){const F=BD.FIGHT,f=F.start(id,o);let g=0;while(!f.over&&g++<200){const a=SLOPPY&&rnd()<.45?['strike','guard','dodge','a'][rnd()*4|0]:F.auto(f);const fl=a==='strike'&&F.spark(f)&&rnd()<.5;const r=F.act(a,{flash:fl});if(!r.length&&SLOPPY){F.act('strike');continue;}ok(r.length,'empty turn '+a+' '+id);ok(isFinite(f.p.hp)&&isFinite(f.q.hp)&&f.p.ce>=0,'numbers');}ok(f.over,'endless '+id);return f;}
const st={};let ends=0;
function play(){let g=0;while(BD.G.cur&&g++<200){const v=BD.scene();ok(v.x.length,'no text '+v.s.id+'/'+v.n);ok(v.ch.length,'no way on '+v.s.id+'/'+v.n);if(!v.ch.length)return;v.x.concat(v.ch.map(c=>c.t)).forEach(t=>ok(!/[{}\[\]|]|undefined|NaN/.test(t),v.s.id+': '+t));
  const c=v.ch[rnd()*v.ch.length|0];let r=BD.choose(c.i);if(r.fight){const f=fight(r.fight,{fear:v.s.fear,floor:v.s.event?.75:0});const k=(v.s.event?'EVENT ':'')+r.fight;st[k]=st[k]||[0,0,0];st[k][0]++;st[k][1]+=f.over==='win';st[k][2]+=f.n;r=BD.choose(c.i,f.over);}ok(r,'choice');ok(!/[{}\[\]|]|undefined/.test(r.r||''),r.r);if(r.end)ends++;}ok(g<200,'endless scene');}
const out={},wo=[],lv=[],by={},su={};
for(let life=0;life<+(process.argv[2]||100);life++){const clans=Object.keys(BD.CLANS),techs=Object.keys(BD.TECHS),clan=clans[life%clans.length],tech=techs[(life*5+life/12|0)%techs.length];
  BD.newLife({side:life%4===3?'curse':'sorcerer',name:'Test<b>',sex:life%2?'f':'m',clan,tech:life%3?tech:'',six:life%10===9,rolls:3});
  if(life%5===4){BD.skip();ok(BD.G.cur.s==='wake','skip to the awakening');}
  let yg=0;while((BD.G.child||BD.G.cur)&&yg++<60){if(BD.G.child&&BD.G.child.reveal){ok(BD.G.asleep,'asleep');if(life%3===0){BD.again();ok(BD.G.rolls===2,'roll again');}const want=BD.G.child.reveal;BD.accept();ok(BD.G.tech===want&&!BD.G.asleep,'awake');if(life%5===4&&life%2){play();BD.skip();ok(!BD.G.child,'skip to 2018');}}else if(BD.G.cur)play();else BD.nextYear();}
  {const G=BD.G,q=G.f;ok(!G.child&&q.awake===1&&q.mio===1,'childhood finished');ok((q.miogone||0)+(q.mioforgot||0)+(q.tunegone||0)===1,'exactly one loss');ok(G.marks.length===15,'marks '+G.marks.length);ok(!G.asleep,'awake');['body','energy','control'].forEach(k=>su[k]=(su[k]||0)+G.stats[k]/100);}
  const w0=st['EVENT guard']?st['EVENT guard'][1]:0;let stop=0,g=0;
  while(!stop&&g++<200){const G=BD.G;for(const id of ['b1','t_b','e1','t_p','b3','t_c','e2','t_m','t_d','b2','f1','f2','e3','e4','b4','e5','e6','f3'])BD.buy(id);
    while(G.act>0){const j=BD.jobs(),x=rnd();if(G.hp<.5)BD.rest();else if(x<.45&&j.length){G.act--;BD.start(j[0]);play();}else if(x<.6){const p=BD.patrol();G.act--;fight(p.foe,p);}else if(x<.8)BD.train(['body','energy','control'][rnd()*3|0]);else{const p=BD.people().filter(q=>q.s);if(p.length){G.act--;BD.start(p[0].s);play();}else BD.hang(BD.people()[0].id);}}
    const r=BD.nextWeek();if(r==='stop')stop=1;else if(BD.G.cur)play();
    BD.save();const before=JSON.stringify(BD.G);BD.G=null;ok(BD.load()&&JSON.stringify(BD.G)===before,'save');}
  const w1=st['EVENT guard']?st['EVENT guard'][1]:0;const T=BD.G.tech;by[T]=by[T]||[0,0];by[T][0]++;by[T][1]+=w1>w0;for(const s of ['mio1','mei1','haru1','exam','film1','cinema','goodwill','costume','shibuya','shib2','shib3','shib4','shib5','shib6','after'])ok(BD.G.done[s],s+' happened');
  lv.push(BD.G.lv);ok(BD.G.done.sendai,'event reached');['gorodead','suzudeaf','mentordead','mentorsaved','nanamisaved','nanamidead','thirtyone'].forEach(k=>out[k]=(out[k]||0)+(BD.G.f[k]?1:0));out.ppl=(out.ppl||0)+BD.G.ppl/100;wo.push(BD.G.act+'|'+BD.jobs().length);const id=['b1','t_b'].find(i=>BD.G.nodes[i]&&!BD.canBack(i));if(id){const p=BD.G.pts;BD.back(id);ok(BD.G.pts>p&&!BD.G.nodes[id],'refund');}
  const w=BD.endLife();ok(w.rolls>=0&&w.rolls<=3,'rolls');}
console.log(process.exitCode?'NOT OK':'OK',n,'checks,',ends,'scenes played, level at the end',(lv.reduce((a,b)=>a+b)/lv.length).toFixed(1));
if(process.argv[3]){console.log('Shibuya, out of 100 lives:',JSON.stringify(out));console.log('at fifteen, on average',su);for(const k in st)console.log(k.padEnd(16),'fights',st[k][0],'won',Math.round(100*st[k][1]/st[k][0])+'%','rounds',(st[k][2]/st[k][0]).toFixed(1));console.log('Lifeguard beaten by technique:',Object.keys(by).map(k=>k+' '+by[k][1]+'/'+by[k][0]).join(', '));}
