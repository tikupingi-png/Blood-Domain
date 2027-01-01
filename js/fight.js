/* Blood Domain: fights, turn by turn. No screen in here.
   You see what they're up to. Every plan has an answer: heavy: dodge. quick: guard. guard: use the time, or go through it. charge: hit it now.
   Their technique has an answer of its own; reading them tells you which. Whoever answers right has an opening for the next blow. */
(function(){
var BD=window.BD,F=BD.FIGHT={};
function R(){return BD.rnd();}
var KIND={h:'heavy',q:'quick',t:'tech',g:'guard',c:'charge'};
/* tools in this fight, and the enemy's rule (tools.js) */
function rule(f,k){return f.e.rule&&f.e.rule.k===k&&!(f.q.lock>0);}
F.rule=rule;
F.start=function(id,o){var G=BD.G,e=BD.FOES[id],T=BD.TECHS[G.tech],m=BD.maxHp(),s=BD.sum;
  if(o&&o.fear)e=Object.assign({},e,{hp:Math.round(e.hp*(1+.12*o.fear)),at:e.at*(1+.07*o.fear)});
  if(o&&o.tough)e=Object.assign({},e,{hp:Math.round(Math.max(e.hp,F.punch()*(6+.7*(o.fear||0)))),at:Math.max(e.at,m*(.14+.012*(o.fear||0)))});// ordinary work keeps up with you
  if(e.up)e=Object.assign({},e,{hp:Math.round(Math.max(e.hp,F.punch()*2*(e.up>1?6:4.4))),at:Math.max(e.at,m*(e.up>1?.26:.19))});// legends wait for you, and grow with you
  /* a nest on the map: what's had time to grow is measured against how strong you are, so it never gets harmless */
  if(o&&o.nest){var b=o.nest,y=F.punch()*2;e=Object.assign({},e,{n:o.nm||e.n,g:Math.min(e.g,[9,9,3,2,1][b]),hp:Math.round(Math.max(e.hp*[0,1,1.15,1.35,1.6][b],b>1?y*[0,0,3.8,5.8,8][b]:0)*(o.weak||1)),at:Math.max(e.at*[0,1,1.1,1.2,1.3][b],b>1?m*[0,0,.155,.245,.335][b]:0)});}
  if(o&&/^hold/.test(o.goal||''))e=Object.assign({},e,{hp:Math.round(e.hp*2.1)});// a task that's about holding out needs something that lasts
  var f={id:id,e:e,n:1,p:{hp:Math.max(10,Math.round(m*Math.max(G.hp,(o&&o.floor)||.4)*(o&&o.tired||1))),max:m,ce:BD.maxCe(),cmax:BD.maxCe(),shield:s('plate'),cd:{}},q:{hp:e.hp,max:e.hp},i:0,log:[],read:0,told:0,flash:0,over:null,first:s('first'),beat:0,o:o||{},t:{},hist:[],store:0,plate:e.rule&&e.rule.k==='plate'?1:0};(G.hold||[]).forEach(function(k){var T=BD.TOOLS[k];f.t[k]={u:T.use?T.use+(k!=='clock'&&BD.knows(k)?1:0):99,cd:0};});
  f.moves=BD.TREE.filter(function(n){return n.tech&&n.tech!=='pas'&&n.tech!=='dom'&&G.nodes[n.id];}).map(function(n){return Object.assign({id:n.tech},T[n.tech]);});if(BD.tamer())f.moves=f.moves.filter(function(m){return m.id!=='a';}).concat((G.zoo||[]).map(function(z){return BD.pet(z.id);}));f.dom=G.nodes.t_d?T.dom:null;if(G.six)f.read=99;F.f=f;plan(f);return f;};
function plan(f){var k=KIND[f.e.plan[f.i%f.e.plan.length]];f.plan=k;f.i++;if(f.q.lock>0&&k==='tech')f.plan='quick';f.say=f.e.say[f.plan==='tech'?'t':f.plan[0]];}
F.answer=function(f){return {heavy:'dodge',quick:'guard',guard:'time',charge:'hit',tech:f.e.tech.ans==='strike'?'hit':f.e.tech.ans}[f.plan];};
F.hint=function(f){if(f.pinned)return 'They can’t do anything this round. Hit them.';if(!f.read&&f.plan==='tech')return 'That’s their technique. You don’t know yet what helps against it. Read them, or guess.';
  return {heavy:'One big blow. Dodge it.',quick:'Fast, and not very hard. Guard.',guard:'They’re behind their guard. Bare blows hardly get through. Read them, breathe, or use something that goes through.',charge:'They’re gathering strength. Hit them now, or the next one will hurt.',tech:f.e.tech.d+' '+({dodge:'Dodge.',guard:'Guard.',strike:'Hit them before they’ve finished.'}[f.e.tech.ans])}[f.plan];};
F.sparkChance=function(){return .16*(1+BD.sum('spark'));};
/* does the next bare blow bring the spark? Asked before the blow, so that the screen can show it */
F.spark=function(f){return BD.G.tech==='none'?false:R()<F.sparkChance();};
F.window=function(){return BD.sum('slow')?340:220;}; // milliseconds
function dmg(f,v,o){o=o||{};var e=f.q,ev=[];if(v<=0)return 0;v*=1+f.beat;f.beat=0;if(e.mark){v*=1+e.mark;e.mark=0;}if(f.open){v*=1.35;f.open=0;}if(f.zoned)v*=1.33;if(rule(f,'learn')&&f.rep&&!f.pinned&&!o.big)v*=.5;if(f.plate&&rule(f,'plate')){if(o.brk||f.plan==='charge'){f.plate=0;f.crack=1;}else v*=.5;}
  var r=BD.sum('rage');if(r)v*=1+r*(1-f.p.hp/f.p.max);if(BD.sum('late')&&f.n>5)v*=1+BD.sum('late');
  if(f.plan==='guard'&&!o.brk&&!f.pinned)v*=.4;if(f.plan==='charge'||f.pinned)v*=1.3;v=Math.round(v);e.hp=Math.max(0,e.hp-v);f.dealt=(f.dealt||0)+v;return v;}
F.power=function(f,m){var G=BD.G,v=m.p||0;if((m.fx||{}).all)v+=BD.zooPower()*6;v*=1+.07*(G.stats.control-3)+.035*(G.lv-1);if(G.tech==='none')v=(m.p||0)*(1+.07*(G.stats.body-5)+.035*(G.lv-1));if(BD.sum('coll'))v*=1+Math.min(.34,(G.zoo||[]).length*.05);if(f.told)v*=BD.sum('loud')?1.45:1.25;return v;};
F.punch=function(){var G=BD.G;return (7+G.stats.body*2.3+G.lv)*(1+BD.sum('strike'));};
/* a: strike guard dodge read tell rct breath dom, or the id of a move (a b c max). o.flash: the spark was caught */
F.act=function(a,o){var f=F.f,G=BD.G,p=f.p,q=f.q,ev=[],stop=0,g=0,dod=0,free=0,m;o=o||{};if(f.over)return [];function say(t,c,n){ev.push({t:t,c:c||'',n:n||0});}
  var tl=/^tool:/.test(a)?a.slice(5):null;if(tl&&F.noTool(f,tl))return [];
  if(!f.second){f.hist.push([p.hp,p.ce]);if(f.hist.length>3)f.hist.shift();}f.rep=f.last0===a&&!tl;if(!/^(read|tell)$/.test(a)&&!tl)f.last0=a;
  var plan0=f.plan,pinned=f.pinned,right=F.answer(f),bare=0;
  if(!/^(strike|guard|dodge|read|breath|tell|rct)$/.test(a)&&!tl)f.tq=1;
  if(a==='strike'){var v=F.punch(),bf=o.flash;if(bf){v=Math.pow(v,1.25)*1.35;f.flash++;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.3));if(BD.sum('zone'))f.zoned=1;}
      var d=dmg(f,v,{brk:bf});say(bf?'Black Flash!':d>v*1.2?'That one went right in.':'You hit them.',bf?'flash':'hit',d);if(plan0==='tech'&&f.e.tech.ans==='strike'&&!pinned){stop=1;say('You’ve interrupted them.','good');}}
  else if(tl)tool(tl);
  else if(a==='guard'){g=1;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.08));}
  else if(a==='dodge')dod=1;
  else if(a==='read'){f.read=Math.max(f.read,99);if(BD.sum('read'))free=1;say(f.e.look?f.e.look:'Now you know what it’s made of: '+f.e.tech.n+'. '+f.e.tech.d,'good');f.open=1;}
  else if(a==='tell'){if(f.told)return [];f.told=1;free=1;say('You explain your technique out loud. It gets stronger for it, and now they know it, too.','good');}
  else if(a==='breath'){p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.3));say('You breathe. It comes back.','good');}
  else if(a==='rct'){var rc=BD.cost(26);if(p.ce<rc||!BD.sum('rct'))return [];p.ce-=rc;var h=Math.round(p.max*.35);p.hp=Math.min(p.max,p.hp+h);say('Minus times minus. It closes.','heal',h);}
  else if(a==='dom'){m=f.dom;var dc=F.domCost();if(!m||f.domUsed||p.ce<dc)return [];p.ce-=dc;f.domUsed=1;say(m.norm?m.n+'.':'Domain Expansion: '+m.n+'.','dom');use(m,1);}
  else {m=f.moves.filter(function(x){return x.id===a;})[0];if(!m||F.blocked(f,m))return [];p.ce-=BD.cost(m.c);if(m.cd)p.cd[a]=f.n+m.cd;if(m.pet){f.pets=f.pets||{};f.pets[m.pet]=1;say(BD.FOES[m.pet].n+': '+m.n.replace(/[“”]/g,'')+'.','');}else say(m.n+'.','');
    if(m.fx&&m.fx.two)F.ready(f).slice(0,2).forEach(function(z){p.cd[z.id]=f.n+z.cd;f.pets=f.pets||{};f.pets[z.pet]=1;if(q.hp>0){say(BD.FOES[z.pet].n+'.','');use(z,0);}});else use(m,0);if(m.fx&&m.fx.all)f.moves.forEach(function(z){if(z.pet){p.cd[z.id]=999;f.pets=f.pets||{};f.pets[z.pet]=1;}});}
  function tool(k){var T=BD.TOOLS[k],s=f.t[k],kn=BD.knows(k),d,h;s.u--;s.used=1;if(T.cd)s.cd=f.n+T.cd-(kn&&(k==='bell'?2:k==='cloud'?1:0));say(T.n+'.','');
    if(k==='nail'){f.pin=Math.max(f.pin||0,1);stop=1;say('Its shadow’s stuck to the floor, and so is the rest.','good');}
    else if(k==='bell'){free=1;f.plan='heavy';f.rung=1;f.say='It’s heard the bell. It’s coming straight at you.';}
    else if(k==='umbrella'){if(plan0==='tech'&&!pinned){stop=1;d=dmg(f,f.e.at*(f.e.tech.mul||1)*1.6,{brk:1,big:1});say('It goes back to where it came from.','hit',d);}else{stop=1;say('It’s only raining outside.','good');}}
    else if(k==='ladle'){bare=1;h=Math.round(p.max*(kn?.25:.2));p.hp=Math.min(p.max,p.hp+h);say('Hot. Salty. Somebody’s put a lot of trouble into that.','heal',h);}
    else if(k==='scales'){h=Math.min(p.hp-1,Math.round(p.max/8));p.hp-=h;say('You put something on the left-hand side.','bad',h);d=dmg(f,h*(kn?4:3),{brk:1,big:1});say('The right-hand side goes down.','hit',d);}
    else if(k==='clock'){free=1;h=f.hist[0];p.hp=Math.max(p.hp,h[0]);p.ce=Math.max(p.ce,h[1]);if(kn)p.cd={};say('It’s twenty to, again.','heal');}
    else if(k==='stop'){bare=1;f.q.lock=(kn?4:3)+1;d=dmg(f,F.punch()*.8,{brk:1,big:1});say('Full stop. They’ve lost the thread.','hit',d);if(plan0==='tech'&&!pinned){stop=1;say('You’ve interrupted them.','good');}}
    else if(k==='rope'){var o=G.tl.rope;o.left--;d=dmg(f,F.punch()*(kn?2.4:1.9),{brk:1,big:1});say('Something in them tears that was supposed to hold.','hit',d);if(f.e.rule&&f.e.rule.k==='plate')f.plate=0;if(o.left<1){delete G.tl.rope;G.hold=G.hold.filter(function(x){return x!=='rope';});say('That was the last piece.','bad');}}
    else if(k==='dragon'){d=dmg(f,F.punch()*.6+f.store*(kn?2.1:1.4),{big:1});f.store=0;say('It gives everything back.','hit',d);}
    else if(k==='cloud'){d=dmg(f,F.punch()*(.5+G.stats.body*.11),{big:1});say('Left. Right. And the third one from somewhere else.','hit',d);}}
  function use(m,big){var x=m.fx||{},d=0;if(x.self){var s=Math.round(x.self*(1-BD.sum('throat')));p.hp=Math.max(1,p.hp-s);say('It costs you something.','bad',s);}
    if(m.p){d=dmg(f,F.power(f,m)*(big?1.1:1),{brk:x.brk||big,big:big});say(big?'It can’t be avoided in here.':d?'It hits.':'','hit',d);}
    if(m.p&&plan0==='tech'&&f.e.tech.ans==='strike'&&!pinned){stop=1;say('You’ve interrupted them.','good');}
    if(x.pin>=1||x.pin&&R()<x.pin){f.pin=Math.max(f.pin||0,Math.ceil(x.pin));stop=1;say('They can’t move.','good');}else if(x.pin)say('They tear themselves loose.','');
    if(x.dodge&&R()<x.dodge)dod=2;if(x.bleed)q.bleed=Math.max(q.bleed||0,x.bleed);if(x.shield){p.shield+=x.shield;say('That’ll hold something.','good');}
    if(x.ally){f.ally=Math.max(f.ally||0,x.ally);f.allyP=big?15:9;}if(x.mark)q.mark=Math.max(q.mark||0,x.mark);if(x.drain){p.ce=Math.min(p.cmax,p.ce+x.drain);}if(x.heal&&d){var h=Math.round(d*x.heal);p.hp=Math.min(p.max,p.hp+h);say('It comes back to you.','heal',h);}if(x.lock){q.lock=x.lock;}if(x.extra)f.extra=x.extra;}
  if(q.hp<=0)return end('win');
  if(free){return done(1);}
  /* a second move in the same round */
  if(f.extra>0&&!f.second){f.extra--;f.second=1;say('And again, before they’ve noticed.','good');return done(1);}
  if(BD.sum('extra')&&f.n%BD.sum('extra')===0&&!f.second){f.second=1;say('You’d planned one more step.','good');return done(1);}
  f.second=0;
  if(f.ally>0){f.ally--;var ad=dmg(f,(f.allyP||9)*(1+.05*G.lv));say('What you let out is biting.','hit',ad);if(q.hp<=0)return end('win');}
  if(q.bleed){var b=Math.round(q.bleed);q.hp=Math.max(0,q.hp-b);say('It goes on hurting them.','hit',b);if(q.hp<=0)return end('win');}
  /* their turn */
  if(f.crack){f.crack=0;say('That’s broken its shell. Now you’re getting through.','good');}
  if(pinned||stop){if(pinned)say('They don’t get round to anything.','');}
  else theirs();
  if(rule(f,'eat')&&!f.dealt&&q.hp<q.max&&p.hp>0){var hh=Math.round(q.max*.05);q.hp=Math.min(q.max,q.hp+hh);say(f.e.rule.n+'.','bad',hh);}f.dealt=0;
  if(rule(f,'half')&&!f.halved&&q.hp<q.max*.5&&p.hp>0){f.halved=1;say(f.e.rule.n+'. It’s not holding back any more.','bad');}
  function back(x){var o=f.open;f.open=0;var d=dmg(f,F.punch()*x,{brk:1});f.open=o;say('And you hit back.','hit',d);}
  function theirs(){var ctr=0,A=f.e.at*(1+.0*f.n),v=0,t=f.e.tech;if(f.charged){A*=1.6;}if(rule(f,'grow'))A*=1+.045*Math.min(9,f.n-1);if(f.halved)A*=1.12;if(f.rung&&plan0==='heavy')A*=1.33;f.rung=0;
    if(plan0==='guard'){say('They wait.','');return;}
    if(plan0==='charge'){f.charged=1;say('They’ve got stronger.','bad');return;}
    if(plan0==='heavy')v=A*1.9;if(plan0==='quick')v=A;if(plan0==='tech')v=A*(t.mul||1);f.charged=0;
    if(f.first){f.first=0;say('It never quite reaches you.','good');return;}
    if(dod){var c=dod===2?1:right==='dodge'?.92:.4+BD.sum('dodge');if(dod===1&&right!=='dodge'&&f.read)c+=.08;if(R()<c){say('You aren’t there any more.','good');if(plan0==='quick'&&rule(f,'twice')&&dod===1){var w2=Math.round(A*.6*(.9+R()*.2));p.hp=Math.max(0,p.hp-w2);say('But there was a second one.','bad',w2);}f.open=1;if(right==='dodge'&&dod===1)back(.75);if(BD.sum('rhythm'))f.beat=BD.sum('rhythm');return;}say('Too slow.','bad');}
    if(plan0==='quick'&&rule(f,'twice'))v*=1.5;if(bare)v*=1.15;
    if(plan0==='tech'&&BD.sum('simple'))v*=.5;var raw=v;
    if(g){if(right==='guard'){v*=.22;f.open=1;ctr=1;}else v*=plan0==='heavy'?.6:.65;}
    v*=.9+R()*.2;v=Math.round(v);if(p.shield){var s=Math.min(p.shield,v);p.shield-=s;v-=s;if(s)say('Your shield takes some of it.','good',s);}
    f.store+=Math.round(g?raw*.8:v);
    p.hp=Math.max(0,p.hp-v);if(v)say(plan0==='tech'?t.n+'.':g&&right==='guard'?'You let it slide off you.':'They hit you.','bad',v);
    if(plan0==='tech'&&!(g&&right==='guard')){if(t.drain){p.ce=Math.max(0,p.ce-t.drain);}if(t.pin&&!f.o.easy){f.slow=1;p.ce=Math.max(0,p.ce-4);say('For a moment you can’t move properly.','bad');}}
    if(ctr&&p.hp>0)back(.6);
    if(p.hp<=0&&BD.sum('wind')&&!f.winded){f.winded=1;p.hp=Math.round(p.max*.33);say('Not yet.','good');}
    else if(p.hp>0&&p.hp<p.max*.25&&BD.sum('wind')&&!f.winded){f.winded=1;var w=Math.round(p.max*.33);p.hp=Math.min(p.max,p.hp+w);say('Second wind.','heal',w);}}
  if(q.hp<=0)return end('win');
  if(p.hp<=0)return end('lose');
  function end(r){f.over=r;var x=f.e.hp;G.hp=r==='win'?Math.max(.15,p.hp/p.max):.2;if(!f.o.dry){var gl=f.o.goal?BD.goal(f):null;delete G.f.goal;if(r==='win'&&gl){if(gl.ok)G.f.goal=1;say((gl.ok?'You’ve done it: ':'You’ve won, but not the way they’d asked: ')+gl.t.toLowerCase()+'.',gl.ok?'good':'bad');}
    if(r==='win'){G.wins++;Object.keys(f.pets||{}).forEach(function(k){var l=BD.petWin(k);if(l)say(BD.FOES[k].n+' has got stronger. Level '+l+'.','good');});Object.keys(f.t).forEach(function(k){if(f.t[k].used&&G.tl[k]){var o=G.tl[k];o.w++;if(o.w===BD.KNOW)say(BD.TOOLS[k].n+' knows you now. '+BD.TOOLS[k].up,'good');}});var up=BD.gain(Math.round(x*.42));if(up)say('Level '+G.lv+'. You’ve got '+(up>1?up+' new Curse Points':'a new Curse Point')+'.','good');}else BD.gain(10);if(f.flash&&!G.f.flash){G.f.flash=1;BD.log('Your first Black Flash.');}}say(r==='win'?(f.e.bye?f.e.bye:'It’s falling apart.'):'Everything goes dark.',r==='win'?'good':'bad');BD.save();f.last=ev;return ev;}
  return done(0);
  function done(same){if(!same){f.n++;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.06)+BD.sum('regen'));f.pinned=0;if(q.lock)q.lock--;if(f.pin>0){f.pin--;f.pinned=1;}plan(f);if(f.halved===1&&!f.pinned&&!(q.lock>0)){f.halved=2;f.plan='tech';f.say=f.e.say.t;}}f.last=ev;return ev;}};
/* the curses that could come out now, the strongest first */
F.ready=function(f){return f.moves.filter(function(m){return m.pet&&!(f.p.cd[m.id]>f.n);}).sort(function(a,b){return b.p-a.p;});};
F.domCost=function(){return BD.G.tech==='none'?0:BD.cost(Math.round(BD.maxCe()*.6));};
F.blocked=function(f,m){if(m.fx&&m.fx.two&&!F.ready(f).length)return 'None of them’s ready';if(f.p.cd[m.id]>900)return 'Used up for today';if(f.p.cd[m.id]>f.n)return 'Again in '+(f.p.cd[m.id]-f.n);if(BD.cost(m.c)>f.p.ce)return 'Too little cursed energy';return '';};
F.noTool=function(f,k){var s=f.t[k],T=BD.TOOLS[k];if(!s||!BD.owns(k))return 'Not with you';if(s.u<1)return 'Not again in this fight';if(s.cd>f.n)return 'Again in '+(s.cd-f.n);if(k==='clock'&&f.hist.length<2)return 'Too early';if(k==='dragon'&&!f.store)return 'It hasn’t felt anything yet';if(k==='bell'&&(f.pinned||f.plan==='heavy'))return 'It’s coming anyway';if(k==='rope'&&!(BD.G.tl.rope&&BD.G.tl.rope.left>0))return 'Used up';return '';};
/* a sensible player, for the tests */
F.auto=function(f){for(var k in f.t)if(!F.noTool(f,k)){var P=f.plan,h=f.p.hp/f.p.max;if(k==='nail'&&!f.pinned&&(P==='tech'||P==='heavy')||k==='bell'&&P==='tech'||k==='umbrella'&&P==='tech'||k==='ladle'&&h<.55&&(f.pinned||P==='guard'||P==='charge')||k==='scales'&&h>.55&&(f.pinned||P==='guard')||k==='clock'&&f.hist[0][0]-f.p.hp>f.p.max*.3||k==='stop'&&P==='tech'||k==='rope'&&(f.plate||P==='guard'&&f.q.hp>150)||k==='dragon'&&f.store>f.p.max*.5&&P!=='heavy'||k==='cloud'&&(f.pinned||P==='charge'))return 'tool:'+k;}
  var a=F.answer(f),L=f.moves.filter(function(m){return !F.blocked(f,m)&&!(F.rule(f,'learn')&&!f.pinned&&f.last0===m.id);}).sort(function(x,y){return y.p-x.p;}),b=L.filter(function(m){return m.p>F.punch()*.9;})[0];
  if(f.dom&&!f.domUsed&&f.p.ce>=F.domCost())return 'dom';if(BD.sum('rct')&&f.p.hp<f.p.max*.35&&f.p.ce>=BD.cost(26))return 'rct';if(f.pinned||f.plan==='charge')return b?b.id:'strike';
  if(f.plan==='tech'&&!f.read)return R()<.5?'guard':'dodge';if(a==='dodge')return 'dodge';if(a==='guard')return b&&R()<.35?b.id:'guard';if(a==='time')return !f.read?'read':b&&b.fx.brk?b.id:f.p.cmax&&f.p.ce<f.p.cmax*.6?'breath':b?b.id:'strike';return b?b.id:'strike';};
})();
