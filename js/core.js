/* Blood Domain: state, chances, saves, the story script. No screen in here, so tools/test.js can run it. */
(function(){
var BD=window.BD=window.BD||{},KEY='bloodDomain.save.v1',META='bloodDomain.meta.v1';
BD.rnd=Math.random;
function R(){return BD.rnd();}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
BD.clamp=clamp;
BD.meta={rolls:0,six:0,lives:0,god:0};
/* ---- rolls ---- */
BD.clanOdds=function(){var L=BD.CLANS,s=0,o=[];Object.keys(L).forEach(function(k){s+=L[k].w;});Object.keys(L).forEach(function(k){o.push({id:k,p:L[k].w/s});});return o.sort(function(a,b){return b.p-a.p;});};
BD.techOdds=function(clan){var c=BD.CLANS[clan],s=0,o=[];Object.keys(BD.TECHS).forEach(function(k){var w=c.even?1:BD.TECHS[k].w+(c.own[k]||0);s+=w;o.push({id:k,w:w});});return o.map(function(x){return {id:x.id,p:x.w/s};}).sort(function(a,b){return b.p-a.p;});};
BD.sixOdds=function(clan){var x=BD.CLANS[clan].six;return x?Math.min(.5,x+(BD.meta.six||0)*.04):0;};
function draw(o){var r=R(),i=0;for(;i<o.length-1;i++){r-=o[i].p;if(r<0)break;}return o[i].id;}
BD.rollClan=function(){return draw(BD.clanOdds());};
BD.rollTech=function(clan){return draw(BD.techOdds(clan));};
BD.rollSix=function(clan){return R()<BD.sixOdds(clan);};
/* family: who from the series you're related to. A spin costs a roll, and a relative brings their clan along */
BD.kinOdds=function(){var L=BD.KIN,s=0;Object.keys(L).forEach(function(k){s+=L[k].w;});return Object.keys(L).map(function(k){return {id:k,p:L[k].w/s};}).sort(function(a,b){return b.p-a.p;});};
BD.rollKin=function(){return draw(BD.kinOdds());};
BD.nm=function(w){var x=BD.WHO[w]||{n:w},G=BD.G;return x.real&&G&&(G.kin===w||BD.is(x.known||'never'))?x.real:x.n;};
/* ---- a life ---- */
BD.newLife=function(o){
  var c=BD.CLANS[o.clan],G=BD.G={v:1,e:1,lk:1,side:o.side||'sorcerer',name:String(o.name||'').trim().slice(0,18)||'Ren',sex:o.sex||'m',clan:o.clan,tech:'none',six:o.clan==='gojo'&&o.six?1:0,school:'tokyo',
    week:0,act:2,hp:1,yen:3000,xp:0,lv:1,pts:2+(c.fx.pts||0),nodes:{root:1,t_a:1},stats:{body:1+(c.fx.body||0),energy:1,control:1+(c.fx.control||0)},marks:[],tl:{},hold:[],asleep:1,rolls:o.rolls||0,child:{age:0,wake:4+Math.floor(R()*4),fate:o.tech||null},bond:{},kin:o.kin&&o.kin!=='nobody'?o.kin:null,f:{},log:[],grade:0,wins:0,done:{},cur:null,god:o.god?1:0,used:{}};
  if(G.god)G.f.god=1;if(G.kin){var kx=BD.KIN[G.kin];Object.keys(kx.st||{}).forEach(function(k){G.stats[k]+=kx.st[k];});G.bond[G.kin]=3;}
  G.cur={s:'y0',n:null};BD.save();return G;};
/* ---- childhood: a year at a time. The technique's asleep until the awakening, somewhere between four and seven ---- */
BD.year=function(){return BD.G.child?2003+BD.G.child.age:2018;};
BD.nextYear=function(){var G=BD.G,c=G.child;if(!c||G.cur||c.reveal)return;c.age++;c.mv=BD.moments(c.age);c.wear=Math.max(0,(c.wear||0)-1);G.hp=1;
  if(c.age>=15){delete G.child;G.cur={s:BD.opening(G),n:null};}else G.cur={s:c.age===c.wake&&G.asleep?'wake':'y'+c.age,n:null};BD.save();};
BD.reveal=function(){var G=BD.G,c=G.child;c.reveal=c.fate||BD.rollTech(G.clan);BD.save();return c.reveal;};
BD.again=function(){var G=BD.G;if(!G.rolls||!G.child||!G.child.reveal)return false;G.rolls--;G.child.reveal=BD.rollTech(G.clan);BD.save();return true;};
BD.accept=function(){var G=BD.G,t=G.tech=G.child.reveal;delete G.child.reveal;delete G.asleep;if(t==='none'){G.stats.body+=BD.TECHS.none.body+G.stats.energy;G.stats.energy=0;}if(t==='spirit'){G.zoo=[{id:'tunnel',lv:1,u:0}];G.seen={tunnel:1};}G.cur={s:'w_'+t,n:null};BD.save();};
/* lets the years go by without looking: somebody else makes the choices */
BD.skip=function(){var G=BD.G,g=0;while(G.child&&!G.child.reveal&&g++<200){if(!G.cur){BD.autoYear();BD.nextYear();if(!G.child||G.cur.s==='wake')break;continue;}if(G.cur.s==='wake')break;var v=BD.scene(),q=v.ch[Math.floor(R()*v.ch.length)];BD.choose(q.i,q.fight?R()<.6?'win':'lose':null);}BD.save();};
/* where your story begins: nobody's is the same */
BD.opening=function(G){if(G.side==='curse')return 'o_hired';if(G.clan!=='none')return 'o_'+G.clan;return BD.TECHS[G.tech].rare?'o_found':'o_alone';};
BD.log=function(t){BD.G.log.push({w:BD.G.week,t:t});if(BD.G.log.length>60)BD.G.log.shift();};
/* everything that adds up: family, tree, technique */
BD.sum=function(k){var G=BD.G,v=BD.CLANS[G.clan].fx[k]||0;if(G.kin)v+=(BD.KIN[G.kin].fx||{})[k]||0;BD.TREE.forEach(function(n){if(!G.nodes[n.id])return;if(n.fx)v+=n.fx[k]||0;if(n.tech==='pas')v+=(BD.TECHS[G.tech].pas.fx[k]||0);});return v;};
BD.maxHp=function(){var G=BD.G;return Math.round(62+G.stats.body*8+G.lv*5+BD.sum('hp'));};
BD.maxCe=function(){var G=BD.G;return G.tech==='none'?0:Math.round(30+G.stats.energy*6+G.lv*2+BD.sum('ce'));};
BD.cost=function(c){return BD.G.six?Math.max(1,Math.round(c/4)):c;};
BD.date=function(){var d=new Date(Date.UTC(2018,5,4+BD.G.week*7));return {d:d.getUTCDate(),m:['January','February','March','April','May','June','July','August','September','October','November','December'][d.getUTCMonth()],w:BD.G.week+1,day:'Monday'};};
BD.need=function(l){return 40+l*30;};
BD.gain=function(xp){var G=BD.G,up=0;G.xp+=xp;while(G.xp>=BD.need(G.lv)){G.xp-=BD.need(G.lv);G.lv++;G.pts++;up++;}return up;};
/* ---- the tree ---- */
BD.node=function(id){return BD.TREE.filter(function(n){return n.id===id;})[0];};
BD.canBuy=function(id){var G=BD.G,n=BD.node(id);if(!n||G.nodes[id])return 'You’ve got it already';if(!n.need.some(function(x){return G.nodes[x];}))return 'Not connected yet';if(G.pts<n.c)return 'It costs '+n.c+', you’ve got '+G.pts;if(BD.rite(id))return 'It wants to be beaten first';return '';};
BD.buy=function(id){if(BD.canBuy(id))return false;var G=BD.G;G.pts-=BD.node(id).c;G.nodes[id]=1;BD.save();return true;};
BD.REFUND=500;
BD.canBack=function(id){var G=BD.G,n=BD.node(id);if(!n||!G.nodes[id]||!n.c)return 'This one stays';
  var left=Object.assign({},G.nodes),ok={root:1},go=1;delete left[id];while(go){go=0;BD.TREE.forEach(function(x){if(left[x.id]&&!ok[x.id]&&x.need&&x.need.some(function(y){return ok[y];})){ok[x.id]=1;go=1;}});}
  if(Object.keys(left).some(function(x){return !ok[x];}))return 'Something else is hanging on it';if(G.yen<BD.REFUND)return 'It costs ¥'+BD.REFUND;return '';};
BD.back=function(id){if(BD.canBack(id))return false;var G=BD.G;delete G.nodes[id];G.pts+=BD.node(id).c;G.yen-=BD.REFUND;BD.save();return true;};
/* ---- saves ---- */
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){BD.nosave=1;}}
function load(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
BD.save=function(){if(BD.G)store(KEY,BD.G);store(META,BD.meta);};
BD.load=function(){var m=load(META),g=load(KEY);if(m&&typeof m==='object')Object.keys(BD.meta).forEach(function(k){if(typeof m[k]==='number')BD.meta[k]=m[k];});
  if(g&&g.kin&&!BD.KIN[g.kin])g.kin=null;if(g&&g.v===1&&BD.CLANS[g.clan]&&BD.TECHS[g.tech]&&g.stats&&g.nodes&&g.f&&g.bond){BD.G=g;g.tl=g.tl||{};g.hold=(g.hold||[]).filter(function(t){return BD.TOOLS[t]&&g.tl[t];});if(g.cur&&!BD.SCENES[g.cur.s])g.cur=null;if(!g.e)['detention','bridge'].forEach(function(s){if(!g.child&&BD.SCENES[s].friday<g.week&&!g.done[s])g.done[s]=-1;});g.e=1;if(g.lk==null)g.lk=0;BD.oldZoo();return true;}BD.G=null;return false;};
/* the end of a life pays rolls for the next one */
BD.worth=function(){var G=BD.G,s=G.wins+G.grade*3+Math.floor((G.ppl||0)/30)+(G.f.saved||0)*4+Object.keys(G.bond).reduce(function(a,k){return a+Math.max(0,G.bond[k]);},0);return {s:s,rolls:s>=26?3:s>=14?2:s>=6?1:0};};
BD.endLife=function(){var w=BD.worth();if(!BD.G.god){BD.meta.rolls=w.rolls;BD.meta.six=Math.min(10,(BD.meta.six||0)+(w.rolls>=2?1:0));}BD.meta.lives++;BD.G=null;try{localStorage.removeItem(KEY);}catch(e){}store(META,BD.meta);return w;};
/* ---- the script: # scene / text / ?cond| text / > ?cond| label => answer -> next [/ other] ; effect ; effect ---- */
BD.SCENES={};
BD.pack=function(o){Object.keys(o).forEach(function(id){var s=o[id];BD.SCENES[id]=Object.assign({id:id,nodes:parse(s.b,id)},s);});};
BD.parse=parse;
function parse(b,id){var N={},n=null,first=null;b.split('\n').forEach(function(l){l=l.trim();if(!l)return;var m;
    if(l[0]==='#'){m=/^#\s*(\w+)(?:\s+@(\w+))?(?:\s+&(\w+))?$/.exec(l);if(!m)throw Error(id+': '+l);n=N[m[1]]={x:[],c:[],who:m[2]||null,bg:m[3]||null};if(!first)first=N._=m[1];return;}
    if(l[0]==='>'){l=l.slice(1).trim();var c={if:null,t:'',r:'',to:null,lose:null,fx:[]};m=/^\?([^|]+)\|\s*(.*)$/.exec(l);if(m){c.if=m[1];l=m[2];}
      var p=l.split(' -> '),q=p[0].split(' => ');var h=q[0].split(' ~ ');c.t=h[0].trim();c.d=(h[1]||'').trim();c.r=(q[1]||'').trim();if(p.length!==2)throw Error(id+': no way on: '+l);var z=p[1].split(' ; '),w=z.shift().split(' / ');c.to=w[0].trim();c.lose=w[1]?w[1].trim():null;c.fx=z.map(function(x){return x.trim();});n.c.push(c);return;}
    m=/^\?([^|]+)\|\s*(.*)$/.exec(l);n.x.push(m?{if:m[1],t:m[2]}:{if:null,t:l});});return N;}
BD.is=function(c){if(!c)return true;var G=BD.G;return c.split('/').some(function(a){return a.split('&').every(function(x){x=x.trim();var no=x[0]==='!';if(no)x=x.slice(1);var p=x.split(':'),v;
    if(p.length===1)v=x==='six'?!!G.six:!!G.f[x];else if(p[0]==='clan')v=G.clan===p[1];else if(p[0]==='tech')v=G.tech===p[1];else if(p[0]==='side')v=G.side===p[1];else if(p[0]==='school')v=G.school===p[1];else if(p[0]==='tool')v=BD.owns(p[1]);else if(p[0]==='done')v=!!G.done[p[1]];else if(p[0]==='kin')v=G.kin===p[1];else if(p[0]==='yen')v=G.yen>=+p[1];else if(p[0]==='grade')v=G.grade>=+p[1];else if(p[0]==='cp')v=(G.cp||0)>=+p[1];else if(p[0]==='bond')v=(G.bond[p[1]]||0)>=+p[2];else throw Error('condition '+x);
    return no?!v:v;});});};
BD.say=function(t){var G=BD.G,f=G.sex==='f',W={N:G.name,C:BD.CLANS[G.clan].n,T:BD.TECHS[G.tech].n,A:BD.TECHS[G.tech].a.n,he:f?'she':'he',He:f?'She':'He',him:f?'her':'him',his:f?'her':'his',boy:f?'girl':'boy',son:f?'daughter':'son',S:G.school==='kyoto'?'Kyoto':'Tokyo',P:(G.ppl||0)-(G.p0||0),Q:G.ppl||0,K:G.kin?BD.KIN[G.kin].n:''};
  return t.replace(/\[([^\[\]:]+(?::[\w]+)*)\?([^|\]]*)\|([^\]]*)\]/g,function(m,c,a,b){return BD.is(c)?a:b;}).replace(/\{(\w+)\}/g,function(m,k){if(!(k in W))throw Error('word '+m);return W[k];});};
BD.fx=function(x){var G=BD.G,m;
  if((m=/^bond:(\w+)([+-]\d+)$/.exec(x))){G.bond[m[1]]=(G.bond[m[1]]||0)+ +m[2];return BD.nm(m[1])+(+m[2]>0?' likes that':' won’t forget that');}
  if((m=/^keep:(\w+)$/.exec(x))){G.f[m[1]]=(G.f[m[1]]||0)+1;return '';}
  if((m=/^yen([+-]\d+)$/.exec(x))){G.yen=Math.max(0,G.yen+ +m[1]);return (+m[1]>0?'+':'−')+'¥'+Math.abs(+m[1]).toLocaleString('en-GB');}
  if((m=/^pts([+-]\d+)$/.exec(x))){G.pts+= +m[1];return +m[1]===1?'+1 Curse Point':m[1]+' Curse Points';}
  if((m=/^(body|energy|control)([+-]\d+)$/.exec(x))){if(m[1]==='energy'&&G.tech==='none')m[1]='body';G.stats[m[1]]+= +m[2];return {body:'Stronger body',energy:'More cursed energy',control:'Better control'}[m[1]];}
  if((m=/^hurt:(\d+)$/.exec(x))){G.hp=Math.max(.1,G.hp-m[1]/100);return 'You’re hurt';}
  if((m=/^heal:(\d+)$/.exec(x))){G.hp=Math.min(1,G.hp+m[1]/100);return 'You feel better';}
  if((m=/^ppl\+(\d+)$/.exec(x))){G.ppl=(G.ppl||0)+ +m[1];return +m[1]+(m[1]==='1'?' person':' people')+' brought out';}
  if((m=/^cp([+-]\d+)$/.exec(x))){G.cp=Math.max(0,(G.cp||0)+ +m[1]);return m[1][0]==='+'?'+'+m[1].slice(1)+' points, '+G.cp+' altogether':m[1].slice(1)+(m[1]==='-100'?' points spent':' points given away');}
  if((m=/^tool:(\w+)$/.exec(x))){BD.getTool(m[1]);return 'New tool: '+BD.TOOLS[m[1]].n;}
  if((m=/^pet:(\w+)$/.exec(x))){if(!BD.tamer()||BD.inZoo(m[1]))return '';G.extra=(G.extra||0)+1;G.zoo.push({id:m[1],lv:1,u:0});BD.save();return BD.FOES[m[1]].n+' is yours, and it’s brought its own chair: room for one more';}
  if((m=/^know:(\w+)$/.exec(x))){if(!BD.owns(m[1])||BD.knows(m[1]))return '';G.tl[m[1]].w=BD.KNOW;return BD.TOOLS[m[1]].n+' knows you now';}
  if((m=/^xp\+(\d+)$/.exec(x))){var u=BD.gain(+m[1]);return u?'Level '+G.lv+', +'+u+(u>1?' Curse Points':' Curse Point'):'';}
  if((m=/^school:(tokyo|kyoto)$/.exec(x))){G.school=m[1];return m[1]==='kyoto'?'Kyoto Jujutsu High':'Tokyo Jujutsu High';}
  if((m=/^grade:(\d)$/.exec(x))){if(+m[1]>G.grade){G.grade=+m[1];return 'You’re '+BD.GRADES[G.grade].toLowerCase()+' now';}return '';}
  if((m=/^mark:(.+)$/.exec(x))){(G.marks=G.marks||[]).push({a:G.child?G.child.age:15,t:BD.say(m[1])});return '';}
  if((m=/^log:(.+)$/.exec(x))){BD.log(BD.say(m[1]));return '';}
  if(x==='free'||x==='nop'||/^(fight|test|goal):/.test(x))return '';throw Error('effect '+x);};
BD.odds=function(k){var x=k.fx.filter(function(f){return /^test:/.test(f);})[0];if(!x)return null;x=x.slice(5).split('|');return clamp(.5+((BD.G.stats[x[0]]||0)-x[1])*.12,.08,.95);};
BD.fightOf=function(k){var x=k.fx.filter(function(f){return /^fight:/.test(f);})[0];return x?x.slice(6):null;};
BD.goalOf=function(k){var x=k.fx.filter(function(f){return /^goal:/.test(f);})[0];return x?x.slice(5):'';};
/* what the player sees now */
BD.scene=function(){var G=BD.G,c=G&&G.cur;if(!c)return null;var s=BD.SCENES[c.s];if(!c.n||!s.nodes[c.n])c.n=s.nodes._;var n=s.nodes[c.n];
  var field=s.m&&c.n==='f';if(field&&c.m==null)c.m=s.m;
  return {field:field,left:c.m,of:s.m,s:s,n:c.n,who:n.who,bg:n.bg||s.bg,r:c.r||'',chips:c.chips||[],x:n.x.filter(function(x){return BD.is(x.if);}).map(function(x){return BD.say(x.t);}),ch:n.c.map(function(k,i){return {i:i,k:k};}).filter(function(z){return BD.is(z.k.if)&&!(field&&c.u&&c.u[z.i]);}).map(function(z){return {i:z.i,free:z.k.fx.indexOf('free')>=0,d:BD.say(z.k.d||''),t:BD.say(z.k.t),odds:BD.odds(z.k),goal:BD.goalOf(z.k),fight:BD.fightOf(z.k)};})};};
/* res: 'win' or 'lose' of a fight or a try. Without it the try is rolled; a fight has to be fought first */
BD.choose=function(i,res){var G=BD.G,c=G.cur,s=BD.SCENES[c.s],k=s.nodes[c.n].c[i];if(!k||!BD.is(k.if))return null;
  if(BD.fightOf(k)&&!res)return {fight:BD.fightOf(k),goal:BD.goalOf(k)};if(k.lose&&!res)res=R()<BD.odds(k)?'win':'lose';
  var to=k.lose&&res==='lose'?k.lose:k.to,chips=k.fx.map(BD.fx).filter(Boolean),r=k.lose&&!BD.fightOf(k)&&res==='lose'?'':BD.say(k.r);
  /* a field: every place costs a moment and can be gone to once. When there are none left, it's decided without you */
  if(s.m&&c.n==='f'){if(c.m==null)c.m=s.m;(c.u=c.u||{})[i]=1;if(k.fx.indexOf('free')<0)c.m--;}if(s.m&&to==='f'&&c.m<=0)to='z';
  if(to==='end'){var kid=G.child;G.done[c.s]=G.week+1;if(s.friday!=null||s.event&&!s.then&&!kid){var nx=BD.friday();if(nx&&!s.then)G.act=Math.max(G.act,1);}G.cur=/^o_/.test(c.s)?{s:G.side==='curse'?'arrivec':'arrive',n:null}:/^w_/.test(c.s)?{s:'world',n:null}:s.then?on(s.then):null;if(c.s==='wake')BD.reveal();if(!G.cur&&kid&&!kid.reveal){var y=BD.young();if(y)G.cur={s:y,n:null};}BD.save();return {end:1,r:r,chips:chips,s:s};}
  if(BD.fightOf(k))r='';c.n=to;c.r=r;c.chips=chips;BD.save();return {r:r,chips:chips,res:res};};
/* the next part; one that isn't meant for this life is passed over */
function on(id){while(id&&!BD.is(BD.SCENES[id].when))id=BD.SCENES[id].then;return id?{s:id,n:null}:null;}
/* what happens to a child of this age besides the year itself */
BD.young=function(){var G=BD.G;return Object.keys(BD.SCENES).filter(function(s){var x=BD.SCENES[s];return x.age===G.child.age&&!G.done[s]&&BD.is(x.when);})[0]||null;};
BD.start=function(id){var G=BD.G;if(id==='shibuya')G.p0=G.ppl||0;G.cur={s:id,n:null};BD.save();};
/* ---- the weeks ---- */
BD.people=function(){var G=BD.G;return Object.keys(BD.WHO).filter(function(w){var x=BD.WHO[w];return (x.side===G.side&&x.talk||G.kin===w&&x.kt)&&BD.is(x.when);}).map(function(w){var n=(BD.WHO[w].talk||[BD.WHO[w].kt]).filter(function(s){return !G.done[s]&&(!BD.SCENES[s].when||BD.is(BD.SCENES[s].when));})[0];return {id:w,s:n||null};});};
BD.jobs=function(){var G=BD.G,L=Object.keys(BD.SCENES).filter(function(s){var x=BD.SCENES[s];return x.job&&!G.done[s]&&(!x.side||x.side===G.side)&&x.job<=G.grade+2;});return L.sort(function(a,b){return (BD.SCENES[a].job-BD.SCENES[b].job)*(G.grade>1?-1:1);}).slice(0,G.f.mei?3:2);};
/* always possible: go out at night and see what's there. The place decides how strong it is */
BD.PLACES=[['An empty playground',0],['A multi-storey car park',1],['An underpass',1],['A night bus',2],['An exam centre',2],['An emergency room',3]];
BD.patrol=function(){var G=BD.G,p=BD.PLACES[(G.week*2+G.act+G.wins)%BD.PLACES.length],L=G.grade>1?['wash','lift','song','rent']:G.grade?['cold','green','rent','locker']:['gum','lost','number'];return {place:p[0],fear:p[1],foe:L[(G.week+G.act)%L.length],pay:(G.grade>1?5000:G.grade?3000:1500)+p[1]*900};};
BD.hang=function(w){var G=BD.G;if(G.act<1)return null;G.act--;var r=[BD.fx('bond:'+w+'+1'),BD.fx('heal:15')];BD.save();return r;};
/* events in which time stands still wait at the end of a week (friday). Scenes with a week come by themselves at the beginning of one */
BD.friday=function(){var G=BD.G;return Object.keys(BD.SCENES).filter(function(s){var x=BD.SCENES[s];return x.friday!=null&&x.friday<=G.week&&!G.done[s]&&BD.is(x.when);}).sort(function(a,b){return BD.SCENES[a].friday-BD.SCENES[b].friday;})[0]||null;};
BD.knock=function(){var G=BD.G;return Object.keys(BD.SCENES).filter(function(s){var x=BD.SCENES[s];return x.week!=null&&x.week<=G.week&&!G.done[s]&&BD.is(x.when);}).sort(function(a,b){return BD.SCENES[a].week-BD.SCENES[b].week;})[0]||null;};
BD.LAST=30;
BD.spend=function(){BD.G.act=Math.max(0,BD.G.act-1);BD.save();};
BD.train=function(k){var G=BD.G;if(G.act<1||G.hp<.25)return null;G.act--;var gf=BD.gift(k),n=G.used['tr_'+k]=(G.used['tr_'+k]||0)+1;G.used.train=(G.used.train||0)+1;var r=[gf&&n%3===0?BD.fx(k+'+2')+', twice over. '+gf:BD.fx(k+'+1'),BD.fx('xp+22')].filter(Boolean);BD.save();return r;};
BD.rest=function(){var G=BD.G;if(G.act<1)return null;G.act--;G.hp=Math.min(1,G.hp+.5);BD.save();return ['You feel better'];};
BD.nextWeek=function(){var G=BD.G;var ev=BD.friday(),kn;if(ev){BD.start(ev);return 'event';}if(G.week>=BD.LAST)return 'stop';
  if(G.act){BD.gain(8*G.act);}G.week++;G.act=2;G.hp=Math.min(1,G.hp+.25);kn=BD.knock();if(kn){BD.start(kn);return 'scene';}BD.save();return 'week';};
})();
