/* Blood Domain: fights, turn by turn. No screen in here.
   You see what they're up to. Every plan has an answer: heavy: dodge. quick: guard. guard: use the time, or go through it. charge: hit it now.
   Their technique has an answer of its own; reading them tells you which. Whoever answers right has an opening for the next blow. */
(function(){
var BD=window.BD,F=BD.FIGHT={};
function R(){return BD.rnd();}
var KIND={h:'heavy',q:'quick',t:'tech',g:'guard',c:'charge'};
F.start=function(id,o){var G=BD.G,e=BD.FOES[id],T=BD.TECHS[G.tech],m=BD.maxHp(),s=BD.sum;
  if(o&&o.fear)e=Object.assign({},e,{hp:Math.round(e.hp*(1+.12*o.fear)),at:e.at*(1+.07*o.fear)});
  var f={id:id,e:e,n:1,p:{hp:Math.max(10,Math.round(m*Math.max(G.hp,(o&&o.floor)||.4))),max:m,ce:BD.maxCe(),cmax:BD.maxCe(),shield:s('plate'),cd:{}},q:{hp:e.hp,max:e.hp},i:0,log:[],read:0,told:0,flash:0,over:null,first:s('first'),beat:0,o:o||{}};
  f.moves=BD.TREE.filter(function(n){return n.tech&&n.tech!=='pas'&&n.tech!=='dom'&&G.nodes[n.id];}).map(function(n){return Object.assign({id:n.tech},T[n.tech]);});f.dom=G.nodes.t_d?T.dom:null;if(G.six)f.read=99;F.f=f;plan(f);return f;};
function plan(f){var k=KIND[f.e.plan[f.i%f.e.plan.length]];f.plan=k;f.i++;if(f.q.lock>0&&k==='tech')f.plan='quick';f.say=f.e.say[f.plan==='tech'?'t':f.plan[0]];}
F.answer=function(f){return {heavy:'dodge',quick:'guard',guard:'time',charge:'hit',tech:f.e.tech.ans==='strike'?'hit':f.e.tech.ans}[f.plan];};
F.hint=function(f){if(f.pinned)return 'They can’t do anything this round. Hit them.';if(!f.read&&f.plan==='tech')return 'That’s their technique. You don’t know yet what helps against it. Read them, or guess.';
  return {heavy:'One big blow. Dodge it.',quick:'Fast, and not very hard. Guard.',guard:'They’re behind their guard. Bare blows hardly get through. Read them, breathe, or use something that goes through.',charge:'They’re gathering strength. Hit them now, or the next one will hurt.',tech:f.e.tech.d+' '+({dodge:'Dodge.',guard:'Guard.',strike:'Hit them before they’ve finished.'}[f.e.tech.ans])}[f.plan];};
F.sparkChance=function(){return .16*(1+BD.sum('spark'));};
/* does the next bare blow bring the spark? Asked before the blow, so that the screen can show it */
F.spark=function(f){return BD.G.tech==='none'?false:R()<F.sparkChance();};
F.window=function(){return BD.sum('slow')?340:220;}; // milliseconds
function dmg(f,v,o){o=o||{};var e=f.q,ev=[];if(v<=0)return 0;v*=1+f.beat;f.beat=0;if(e.mark){v*=1+e.mark;e.mark=0;}if(f.open){v*=1.35;f.open=0;}if(f.zoned)v*=1.33;
  var r=BD.sum('rage');if(r)v*=1+r*(1-f.p.hp/f.p.max);if(BD.sum('late')&&f.n>5)v*=1+BD.sum('late');
  if(f.plan==='guard'&&!o.brk&&!f.pinned)v*=.4;if(f.plan==='charge'||f.pinned)v*=1.3;v=Math.round(v);e.hp=Math.max(0,e.hp-v);return v;}
F.power=function(f,m){var G=BD.G,v=m.p||0;v*=1+.07*(G.stats.control-3)+.035*(G.lv-1);if(G.tech==='none')v=(m.p||0)*(1+.07*(G.stats.body-5)+.035*(G.lv-1));if(BD.sum('coll'))v*=1+Math.min(.34,G.wins*.03);if(f.told)v*=BD.sum('loud')?1.45:1.25;return v;};
F.punch=function(){var G=BD.G;return (7+G.stats.body*2.3+G.lv)*(1+BD.sum('strike'));};
/* a: strike guard dodge read tell rct breath dom, or the id of a move (a b c max). o.flash: the spark was caught */
F.act=function(a,o){var f=F.f,G=BD.G,p=f.p,q=f.q,ev=[],stop=0,g=0,dod=0,free=0,m;o=o||{};if(f.over)return [];function say(t,c,n){ev.push({t:t,c:c||'',n:n||0});}
  var plan0=f.plan,pinned=f.pinned,right=F.answer(f);
  if(a==='strike'){var v=F.punch(),bf=o.flash;if(bf){v=Math.pow(v,1.25)*1.35;f.flash++;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.3));if(BD.sum('zone'))f.zoned=1;}
      var d=dmg(f,v,{brk:bf});say(bf?'Black Flash!':d>v*1.2?'That one went right in.':'You hit them.',bf?'flash':'hit',d);if(plan0==='tech'&&f.e.tech.ans==='strike'&&!pinned){stop=1;say('You’ve interrupted them.','good');}}
  else if(a==='guard'){g=1;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.08));}
  else if(a==='dodge')dod=1;
  else if(a==='read'){f.read=Math.max(f.read,99);if(BD.sum('read'))free=1;say(f.e.human?'You’re watching her feet.':'Now you know what it’s made of: '+f.e.tech.n+'. '+f.e.tech.d,'good');f.open=1;}
  else if(a==='tell'){if(f.told)return [];f.told=1;free=1;say('You explain your technique out loud. It gets stronger for it, and now they know it, too.','good');}
  else if(a==='breath'){p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.3));say('You breathe. It comes back.','good');}
  else if(a==='rct'){var rc=BD.cost(26);if(p.ce<rc||!BD.sum('rct'))return [];p.ce-=rc;var h=Math.round(p.max*.35);p.hp=Math.min(p.max,p.hp+h);say('Minus times minus. It closes.','heal',h);}
  else if(a==='dom'){m=f.dom;var dc=F.domCost();if(!m||f.domUsed||p.ce<dc)return [];p.ce-=dc;f.domUsed=1;say(m.norm?m.n+'.':'Domain Expansion: '+m.n+'.','dom');use(m,1);}
  else {m=f.moves.filter(function(x){return x.id===a;})[0];if(!m||F.blocked(f,m))return [];p.ce-=BD.cost(m.c);if(m.cd)p.cd[a]=f.n+m.cd;say(m.n+'.','');use(m,0);}
  function use(m,big){var x=m.fx||{},d=0;if(x.self){var s=Math.round(x.self*(1-BD.sum('throat')));p.hp=Math.max(1,p.hp-s);say('It costs you something.','bad',s);}
    if(m.p){d=dmg(f,F.power(f,m)*(big?1.1:1),{brk:x.brk||big});say(big?'It can’t be avoided in here.':d?'It hits.':'','hit',d);}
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
  if(pinned||stop){if(pinned)say('They don’t get round to anything.','');}
  else theirs();
  function back(x){var o=f.open;f.open=0;var d=dmg(f,F.punch()*x,{brk:1});f.open=o;say('And you hit back.','hit',d);}
  function theirs(){var ctr=0,A=f.e.at*(1+.0*f.n),v=0,t=f.e.tech;if(f.charged){A*=1.6;}
    if(plan0==='guard'){say('They wait.','');return;}
    if(plan0==='charge'){f.charged=1;say('They’ve got stronger.','bad');return;}
    if(plan0==='heavy')v=A*1.9;if(plan0==='quick')v=A;if(plan0==='tech')v=A*(t.mul||1);f.charged=0;
    if(f.first){f.first=0;say('It never quite reaches you.','good');return;}
    if(dod){var c=dod===2?1:right==='dodge'?.92:.4+BD.sum('dodge');if(dod===1&&right!=='dodge'&&f.read)c+=.08;if(R()<c){say('You aren’t there any more.','good');f.open=1;if(right==='dodge'&&dod===1)back(.75);if(BD.sum('rhythm'))f.beat=BD.sum('rhythm');return;}say('Too slow.','bad');}
    if(plan0==='tech'&&BD.sum('simple'))v*=.5;
    if(g){if(right==='guard'){v*=.22;f.open=1;ctr=1;}else v*=plan0==='heavy'?.6:.65;}
    v*=.9+R()*.2;v=Math.round(v);if(p.shield){var s=Math.min(p.shield,v);p.shield-=s;v-=s;if(s)say('Your shield takes some of it.','good',s);}
    p.hp=Math.max(0,p.hp-v);if(v)say(plan0==='tech'?t.n+'.':g&&right==='guard'?'You let it slide off you.':'They hit you.','bad',v);
    if(plan0==='tech'&&!(g&&right==='guard')){if(t.drain){p.ce=Math.max(0,p.ce-t.drain);}if(t.pin&&!f.o.easy){f.slow=1;p.ce=Math.max(0,p.ce-4);say('For a moment you can’t move properly.','bad');}}
    if(ctr&&p.hp>0)back(.6);
    if(p.hp<=0&&BD.sum('wind')&&!f.winded){f.winded=1;p.hp=Math.round(p.max*.33);say('Not yet.','good');}
    else if(p.hp>0&&p.hp<p.max*.25&&BD.sum('wind')&&!f.winded){f.winded=1;var w=Math.round(p.max*.33);p.hp=Math.min(p.max,p.hp+w);say('Second wind.','heal',w);}}
  if(q.hp<=0)return end('win');
  if(p.hp<=0)return end('lose');
  function end(r){f.over=r;var x=f.e.hp;G.hp=r==='win'?Math.max(.15,p.hp/p.max):.2;if(!f.o.dry){if(r==='win'){G.wins++;var up=BD.gain(Math.round(x*.42));if(up)say('Level '+G.lv+'. You’ve got '+(up>1?up+' new Curse Points':'a new Curse Point')+'.','good');}else BD.gain(10);if(f.flash&&!G.f.flash){G.f.flash=1;BD.log('Your first Black Flash.');}}say(r==='win'?(f.e.human?'She holds up both hands.':'It’s falling apart.'):'Everything goes dark.',r==='win'?'good':'bad');BD.save();f.last=ev;return ev;}
  return done(0);
  function done(same){if(!same){f.n++;p.ce=Math.min(p.cmax,p.ce+Math.round(p.cmax*.06)+BD.sum('regen'));f.pinned=0;if(q.lock)q.lock--;if(f.pin>0){f.pin--;f.pinned=1;}plan(f);}f.last=ev;return ev;}};
F.domCost=function(){return BD.G.tech==='none'?0:BD.cost(Math.round(BD.maxCe()*.6));};
F.blocked=function(f,m){if(m.cd&&f.p.cd[m.id]>f.n)return 'Again in '+(f.p.cd[m.id]-f.n);if(BD.cost(m.c)>f.p.ce)return 'Too little cursed energy';return '';};
/* a sensible player, for the tests */
F.auto=function(f){var a=F.answer(f),L=f.moves.filter(function(m){return !F.blocked(f,m);}).sort(function(x,y){return y.p-x.p;}),b=L.filter(function(m){return m.p>F.punch()*.9;})[0];
  if(f.dom&&!f.domUsed&&f.p.ce>=F.domCost())return 'dom';if(BD.sum('rct')&&f.p.hp<f.p.max*.35&&f.p.ce>=BD.cost(26))return 'rct';if(f.pinned||f.plan==='charge')return b?b.id:'strike';
  if(f.plan==='tech'&&!f.read)return R()<.5?'guard':'dodge';if(a==='dodge')return 'dodge';if(a==='guard')return b&&R()<.35?b.id:'guard';if(a==='time')return !f.read?'read':b&&b.fx.brk?b.id:f.p.cmax&&f.p.ce<f.p.cmax*.6?'breath':b?b.id:'strike';return b?b.id:'strike';};
})();
