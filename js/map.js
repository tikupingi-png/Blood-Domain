/* Blood Domain: the map of Japan, without the screen. Where everything is, how far away, what you know of it.
   G.map: home (tile), at (tiles you've been to), tr (your traces [tile, week, text]), nest (curses that sit somewhere {t,f,x,w,n}), wk (the week the nests are from) */
(function(){
var BD=window.BD,J=BD.JAPAN,M=BD.MAP={};
/* ---- geography ---- */
var D=Math.PI/180,R0=35.7*D;
function raw(l,p){var k=Math.sqrt(2/(1+Math.cos(p)*Math.cos(l)));return [k*Math.cos(p)*Math.sin(l),k*Math.sin(p)];}
var C0=raw(138.5*D,R0);
M.xy=function(lon,lat){var l=(lon-138.5)*D,p=lat*D,x=Math.cos(l)*Math.cos(p),y=Math.sin(l)*Math.cos(p),z=Math.sin(p),q=raw(Math.atan2(y,x*Math.cos(R0)+z*Math.sin(R0)),Math.asin(z*Math.cos(R0)-x*Math.sin(R0)));return [2500+1700*(q[0]-C0[0]),-1930-1700*(q[1]-C0[1])];};
function rings(L){return L.map(function(a){var o=[],x=0,y=0;for(var i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/10,y/10]);}return o;});}
function mid(r){var a=0,x=0,y=0;r.forEach(function(p,i){var q=r[(i+1)%r.length],c=p[0]*q[1]-q[0]*p[1];a+=c;x+=(p[0]+q[0])*c;y+=(p[1]+q[1])*c;});return a?[x/3/a,y/3/a,Math.abs(a/2)]:[r[0][0],r[0][1],0];}
M.REG={hokkaido:['Hokkaidō','北'],tohoku:['Tōhoku','東'],kanto:['Kantō','関'],chubu:['Chūbu','中'],kansai:['Kansai','近'],chugoku:['Chūgoku','国'],shikoku:['Shikoku','四'],kyushu:['Kyūshū','九']};
function reg(p){return p<2?'hokkaido':p<8?'tohoku':p<15?'kanto':p<24?'chubu':p<31?'kansai':p<36?'chugoku':p<40?'shikoku':'kyushu';}
M.PREF=',Hokkaidō,Aomori,Iwate,Miyagi,Akita,Yamagata,Fukushima,Ibaraki,Tochigi,Gunma,Saitama,Chiba,Tokyo,Kanagawa,Niigata,Toyama,Ishikawa,Fukui,Yamanashi,Nagano,Gifu,Shizuoka,Aichi,Mie,Shiga,Kyoto,Ōsaka,Hyōgo,Nara,Wakayama,Tottori,Shimane,Okayama,Hiroshima,Yamaguchi,Tokushima,Kagawa,Ehime,Kōchi,Fukuoka,Saga,Nagasaki,Kumamoto,Ōita,Miyazaki,Kagoshima,Okinawa'.split(',');
M.TER={c:'City',m:'Mountains',s:'Coast',w:'Woods',f:'Fields'};
M.tiles=J.tiles.map(function(t,i){var g=rings(t[1]),c=mid(g[0]);return {i:i,p:t[0],r:reg(t[0]),g:g,x:c[0],y:c[1],a:c[2],ter:J.ter[i]};});
M.pref={};Object.keys(J.pref).forEach(function(k){M.pref[k]=rings(J.pref[k]);});M.reg={};Object.keys(J.reg).forEach(function(k){M.reg[k]=rings(J.reg[k]);});
/* which tile is under this point: inside first, otherwise the nearest one within reach */
function inside(r,x,y){var o=false;for(var i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])o=!o;return o;}
M.at=function(x,y,reach){var b=null,bd=1e9;for(var i=0;i<1000;i++){var t=M.tiles[i],d=(t.x-x)*(t.x-x)+(t.y-y)*(t.y-y);if(d<900&&t.g.some(function(r){return inside(r,x,y);}))return i;if(d<bd){bd=d;b=i;}}return bd<=(reach||1e9)?b:null;};
/* towns: the names on the map. 1 = a station of the fast trains */
var TOWN={Sapporo:[141.35,43.06],Asahikawa:[142.37,43.77],Kushiro:[144.38,42.98],'Hakodate':[140.65,41.9,1],Aomori:[140.74,40.82,1],Morioka:[141.15,39.7,1],Akita:[140.1,39.72,1],Sendai:[140.87,38.27,1],Yamagata:[140.34,38.24,1],Fukushima:[140.47,37.76,1],Niigata:[139.04,37.92,1],Nagano:[138.19,36.65,1],Toyama:[137.21,36.7,1],Kanazawa:[136.65,36.56,1],Fukui:[136.22,36.06],Shizuoka:[138.38,34.98,1],Hamamatsu:[137.72,34.71,1],Nagoya:[136.9,35.17,1],Gifu:[136.76,35.42,1],Takasaki:[139.07,36.39,1],Utsunomiya:[139.88,36.56,1],Mito:[140.47,36.37],'Ōmiya':[139.65,35.86,1],Chiba:[140.12,35.61],Yokohama:[139.64,35.44,1],Kawasaki:[139.69,35.54],Odawara:[139.15,35.25,1],
 'Tokyo Station':[139.767,35.681,1],Shibuya:[139.70,35.655],Shinjuku:[139.69,35.692],Ikebukuro:[139.71,35.735],Ueno:[139.777,35.715],Adachi:[139.80,35.78],Edogawa:[139.87,35.70],'Ōta':[139.72,35.57],Setagaya:[139.64,35.645],'Nakano':[139.66,35.71],'Kichijōji':[139.57,35.703],Tachikawa:[139.41,35.70],'Hachiōji':[139.32,35.655],'Nishi-Tōkyō':[139.54,35.735],Okutama:[139.06,35.81],
 Kyoto:[135.76,34.99,1],Fushimi:[135.77,34.93],Arashiyama:[135.66,35.02],Kibune:[135.76,35.12],Uji:[135.82,34.87],Maizuru:[135.33,35.46],Kameoka:[135.55,35.03],'Ōtsu':[135.88,35.0],Hikone:[136.25,35.27],Nara:[135.83,34.68],'Kōya':[135.58,34.21],Wakayama:[135.17,34.23],'Umeda':[135.5,34.70,1],Sakai:[135.47,34.56],'Kōbe':[135.19,34.69,1],Himeji:[134.69,34.84,1],Tsu:[136.5,34.72],
 Okayama:[133.93,34.66,1],Hiroshima:[132.46,34.39,1],Matsue:[133.05,35.47],Tottori:[134.23,35.5],Yamaguchi:[131.47,34.18,1],Takamatsu:[134.04,34.34],Tokushima:[134.55,34.07],Matsuyama:[132.77,33.84],'Kōchi':[133.53,33.56],Kokura:[130.88,33.88,1],Fukuoka:[130.4,33.59,1],Saga:[130.3,33.26],Nagasaki:[129.87,32.75],Kumamoto:[130.7,32.8,1],'Ōita':[131.6,33.24],Miyazaki:[131.42,31.91],Kagoshima:[130.55,31.6,1],'Mount Fuji':[138.73,35.36],Kamakura:[139.55,35.32],'Nikkō':[139.6,36.75],'Chōshi':[140.83,35.73],Sakurajima:[130.66,31.58],Ichinoseki:[141.12,38.93]};
M.TOWN={};M.names={};Object.keys(TOWN).forEach(function(k){var t=TOWN[k],p=M.xy(t[0],t[1]),i=M.at(p[0],p[1]);M.TOWN[k]={i:i,x:p[0],y:p[1],st:!!t[2]};if(!M.names[i])M.names[i]=k;});
var mids={};M.tiles.forEach(function(t){var m=mids[t.p]=mids[t.p]||{x:0,y:0,a:0,l:1e9,r:-1e9,t:1e9,b:-1e9};m.x+=t.x*t.a;m.y+=t.y*t.a;m.a+=t.a;m.l=Math.min(m.l,t.x);m.r=Math.max(m.r,t.x);m.t=Math.min(m.t,t.y);m.b=Math.max(m.b,t.y);});
M.name=function(i){if(M.names[i])return M.names[i];var t=M.tiles[i],m=mids[t.p],dx=(t.x-m.x/m.a)/Math.max(1,m.r-m.l),dy=(t.y-m.y/m.a)/Math.max(1,m.b-m.t),n=M.PREF[t.p];return Math.abs(dx)<.14&&Math.abs(dy)<.14?'The middle of '+n:Math.abs(dx)>Math.abs(dy)?(dx>0?'Eastern ':'Western ')+n:(dy>0?'Southern ':'Northern ')+n;};
M.km=function(a,b){var s=M.tiles[a],t=M.tiles[b];return Math.hypot(s.x-t.x,s.y-t.y)*3.75;};
/* ---- clan land: the tiles round the family's house ---- */
var LAND={gojo:[135.74,35.13,13],zenin:[135.1,35.32,13],kamo:[135.95,34.45,12],fushiguro:[139.33,36.0,13],kugisaki:[141.25,39.35,18],okkotsu:[140.72,38.5,13],inumaki:[135.5,33.95,14],mizuchi:[136.4,35.95,14],kurogane:[132.95,35.22,14]};
M.COL={gojo:'#6fb7ff',zenin:'#d8323f',kamo:'#ff8a4a',fushiguro:'#9c8cff',kugisaki:'#ffb04a',okkotsu:'#f0a8d8',inumaki:'#c9d05a',mizuchi:'#35c6c0',kurogane:'#c3cad6'};
M.own={};M.seat={};Object.keys(LAND).forEach(function(k){var l=LAND[k],p=M.xy(l[0],l[1]),s=M.at(p[0],p[1]);M.seat[k]=s;M.tiles.filter(function(t){return !M.own[t.i]&&(k!=='fushiguro'||t.p===11);}).sort(function(a,b){return M.km(a.i,s)-M.km(b.i,s);}).slice(0,l[2]).forEach(function(t){M.own[t.i]=k;});});
M.fallen=function(k){return k==='zenin'&&!!(BD.G&&BD.G.done.zenin);};
/* ---- where things are. Two towns: for the school in Tokyo, and for the one in Kyoto ---- */
var AT={j_desk:['Setagaya','Fushimi'],j_station:['Ueno','Kyoto'],j_office:['Ōta','Sakai'],j_vending:['Adachi','Uji'],j_cross:['Kichijōji','Ōtsu'],j_flat:['Edogawa','Kōbe'],j_ward:['Tachikawa','Nara'],j_wash:['Nakano','Umeda'],j_lift:['Yokohama','Sakai'],j_song:['Ikebukuro','Umeda'],j_exam:['Ōmiya','Hikone'],j_ring:['Chiba','Kameoka'],j_school2:['Takasaki','Maizuru'],
q_limitless:['Chiba','Ōtsu'],q_shadows:['Ōmiya','Nara'],q_projection:['Shinjuku','Umeda'],q_blood:['Hachiōji','Kōbe'],q_speech:['Kamakura','Uji'],q_straw:['Kibune','Kibune'],q_spirit:['Adachi','Sakai'],q_boogie:['Ueno','Kyoto'],q_ratio:['Kawasaki','Himeji'],q_iron:['Kōya','Kōya'],q_water:['Okutama','Hikone'],q_none:['Nagoya','Nagoya'],q_kota:'home',q_look:['Niigata','Fukui'],q_map:'home',q_foot:['Sendai','Okayama'],q_piano:['Yokohama','Kōbe'],q_hunter:'home',q_bell:['Odawara','Kameoka'],q_nail:['Edogawa','Arashiyama'],q_umb:['Tokyo Station','Kyoto'],q_goro:['Tachikawa','Tachikawa'],q_kiri:'shop',
detention:'Nishi-Tōkyō',bridge:'Ōmiya',rings:'Tokyo Station',zenin:'#zenin',court:'Ikebukuro',colonies:'Sendai',bath:'Shinjuku',open:'Chōshi',shin1:'Shinjuku',sendai:'Sendai',cinema:'Kawasaki',goodwill:'school',shibuya:'Shibuya'};
M.town=function(k){return M.TOWN[k].i;};
M.school=function(w){var p=w==='kyoto'?M.xy(135.72,35.07):M.xy(139.14,35.74);return M.at(p[0],p[1]);};
/* where you live: as a child at home, later at the school, or behind the sweet shop */
var KH={yuji:'Sendai',junpei:'Kawasaki',nanami:'Setagaya',geto:'Chiba'},TO=['Niigata','Nagoya','Okayama','Hamamatsu','Takasaki','Kanazawa','Fukuoka','Sapporo','Matsuyama','Yamagata','Kamakura','Nagano','Kumamoto','Tachikawa','Wakayama','Mito'];
function hash(s){var h=7;s=String(s);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%1000003;return h;}
M.state=function(){var G=BD.G;if(!G)return null;if(!G.map)G.map={home:G.clan!=='none'&&M.seat[G.clan]!=null?M.seat[G.clan]:M.town(KH[G.kin]||TO[hash(G.name+G.tech)%TO.length]),at:[],tr:[],nest:[],wk:0};return G.map;};
M.base=function(){var G=BD.G,m=M.state();return G.child?m.home:G.side==='curse'?M.town('Nakano'):M.school(G.school);};
M.where=function(id){var a=AT[id];if(!a)return null;if(a==='home')return M.state().home;if(a==='shop')return M.shop();if(a==='school')return M.school('tokyo');if(a[0]==='#')return M.seat[a.slice(1)];return M.town(typeof a==='string'?a:a[BD.G.school==='kyoto'&&BD.G.side!=='curse'?1:0]);};
M.shop=function(){return M.town(BD.G.school==='kyoto'&&BD.G.side!=='curse'?'Kyoto':'Ueno');};
/* a curse you could catch lives in the same place all year. Two out of three are within reach */
M.lair=function(id){var h=hash(id+'z'),b=M.base(),T=Object.keys(M.TOWN).map(function(k){return M.TOWN[k].i;}),n=T.filter(function(i){return M.km(b,i)<=M.NEAR;});return h%3?n[h%n.length]:T[h%T.length];};
/* ---- the way there. Near is free. With a station at both ends it costs the fare. Otherwise it costs the whole week. After Shibuya no train goes out of Tokyo any more ---- */
M.NEAR=95;
function rail(i){return Object.keys(M.TOWN).some(function(k){var t=M.TOWN[k],s=M.tiles[i];return t.st&&Math.hypot(t.x-s.x,t.y-s.y)*3.75<38;});}
M.trains=function(){return !BD.G.f.shibuyadone;};
M.way=function(i,k){if(k==='p')return {x:0,yen:0,km:Math.round(M.km(M.base(),i)),t:M.km(M.base(),i)>M.NEAR?'You’ll meet halfway':'Near'};var b=M.base(),km=Math.round(M.km(b,i)),fare=Math.round(km*.1)*100;if(km<=M.NEAR)return {x:0,yen:0,km:km,t:i===b?'You live here':'Near'};
  if(rail(i)&&M.trains()&&BD.G.yen>=fare)return {x:0,yen:fare,km:km,t:'By train, ¥'+fare.toLocaleString('en-GB')};
  return {x:1,yen:0,km:km,t:(rail(i)?M.trains()?'You can’t afford the train':'There aren’t any trains':'There’s no fast train there')+': it takes the whole week'};};
M.can=function(i,k){var w=M.way(i,k);return BD.G.act<1?'No time left this week':BD.G.act<1+w.x?'Too far for what’s left of this week':'';};
/* pays for the way. What you do there costs its own time */
M.travel=function(i){var w=M.way(i),G=BD.G;if(M.can(i))return null;if(w.yen)G.yen-=w.yen;if(w.x)G.act-=w.x;M.visit(i);return w;};
M.visit=function(i){var m=M.state();if(m.at.indexOf(i)<0)m.at.push(i);};
M.trace=function(i,t){var m=M.state();M.visit(i);m.tr.push([i,BD.G.child?-BD.G.child.age:BD.G.week,t]);if(m.tr.length>60)m.tr.shift();};
/* ---- fog: what you've never seen, and nobody's told you about ---- */
M.sight=function(){var G=BD.G,m=M.state(),L=[[m.home,G.child?14+G.child.age*6:95]];if(!G.child){L.push([M.base(),110]);L.push([M.town('Shibuya'),60]);M.spots().forEach(function(s){L.push([s.i,26]);});}m.at.forEach(function(i){L.push([i,G.child?24:62]);});return L;};
M.clear=function(S,i){return S.some(function(s){return M.km(s[0],i)<=s[1];});};
/* ---- nests: a curse that sits somewhere, and gets worse every third week ---- */
var NP=[['An empty playground',0],['A car park',0],['An underpass',1],['A swimming pool in winter',1],['A night bus',1],['An exam centre',2],['An emergency room',2],['A house nobody’s sold since 1994',2]];
var NL=[['gum','lost','number'],['cold','green','rent','locker'],['wash','lift','song','rent']];
M.grow=function(){var G=BD.G,m=M.state();if(G.child||m.wk>=G.week&&m.nest.length)return;var r=hash(G.name+G.week+'n'),pool=Object.keys(M.TOWN);function rn(n){r=(r*16807+11)%2147483647;return r%n;}
  if(m.wk)m.nest.forEach(function(n){n.w++;if(n.w%3===0&&n.x<3)n.x++;});
  for(var g=0;m.nest.length<4&&g<60;g++){var far=m.nest.length>=2,t=M.TOWN[pool[rn(pool.length)]].i,km=M.km(M.base(),t);if((km<=M.NEAR)===far||m.nest.some(function(n){return n.t===t;}))continue;var L=NL[Math.min(2,G.grade)],p=NP[rn(NP.length)];m.nest.push({t:t,f:L[rn(L.length)],x:p[1],w:0,n:p[0]});}
  m.wk=G.week;};
M.pay=function(n){return Math.round(((BD.G.grade>1?5000:BD.G.grade?3000:1500)+n.x*900)*(M.km(M.base(),n.t)>M.NEAR?1.6:1)/100)*100;};
M.cleared=function(n){var m=M.state();m.nest=m.nest.filter(function(q){return q!==n&&q.t!==n.t;});M.trace(n.t,'You beat '+BD.FOES[n.f].n.replace(/^The /,'the ')+' here.');};
/* ---- everything that's marked. k: m mission, o only for you, e story, c curse, h a curse that you could catch, s school, t shop, p people, g colony, x home, b bad place of a child ---- */
M.LAYER={m:'missions',o:'missions',e:'missions',c:'curses',h:'curses',b:'curses',p:'people',s:'places',t:'places',x:'places',g:'places',y:'yours'};
var PAT=['Setagaya','Kichijōji','Adachi','Ikebukuro','Hachiōji','Edogawa'],PAK=['Fushimi','Uji','Ōtsu','Arashiyama','Umeda','Nara'];
M.night=function(){var G=BD.G,p=BD.patrol(),k=BD.PLACES.map(function(x){return x[0];}).indexOf(p.place);return M.town((G.school==='kyoto'&&G.side!=='curse'?PAK:PAT)[k]);};
M.person=function(w){var G=BD.G,ky=M.school('kyoto'),tk=M.school('tokyo');return w==='rei'||w==='nakano'?M.town('Nakano'):w==='goro'?M.town(G.school==='kyoto'?'Kyoto':'Tachikawa'):w==='yuji'?G.done.sendai?tk:M.town('Sendai'):w==='junpei'?M.town('Kawasaki'):w==='nanami'?M.town('Tokyo Station'):w==='nobara'?G.week<4?M.town('Ichinoseki'):tk:w==='noritoshi'?ky:w==='naoya'?M.seat.zenin:/^(suzu|kiri)$/.test(w)?M.school(G.school):tk;};
M.spots=function(){var G=BD.G,m=M.state(),L=[],S=BD.SCENES;function add(k,i,t,x,a,go,id,o){L.push(Object.assign({k:k,i:i,t:t,x:x,a:a,go:go,id:id},o));}
  if(G.child){var c=G.child;add('x',m.home,'Home',c.age<7?'You know every centimetre of it.':'There’s a light on in the kitchen.',null,null,'home');
    if(G.clan==='none'&&c.age>6||c.age>6)add('s',M.beside(m.home,1),'Your school',c.age<12?'The gate’s always a bit too heavy.':'Nobody here knows what you can see.',null,null,'kid');
    if(BD.drills)BD.drills().forEach(function(d){if(d.x.k==='fight')add('b',M.beside(m.home,3+(G.used.hunt||0)%3),'A bad place',d.x.b+'.','drill|'+d.id,'Fight',d.id,{no:d.no,free:1});});return L;}
  M.grow();var ev=BD.friday();
  if(ev&&M.where(ev)!=null)add('e',M.where(ev),null,null,'next','Go',ev,{free:1});
  BD.mine().forEach(function(id){add('o',M.where(id),S[id].t,S[id].why+'. '+S[id].place,'job|'+id,'Play',id,{fear:S[id].fear});});
  BD.jobs().forEach(function(id){add('m',M.where(id),S[id].t,S[id].place,'job|'+id,'Play',id,{fear:S[id].fear});});
  var p=BD.patrol();add('c',M.night(),'Go out at night',p.place,'patrol','Fight','night',{fear:p.fear,yen:p.pay});
  m.nest.forEach(function(n,j){add('c',n.t,BD.FOES[n.f].n,n.n+(n.w>2?'. It’s been getting stronger for '+n.w+' weeks':''),'nest|'+j,'Fight','nest'+j,{fear:n.x,yen:M.pay(n)});});
  if(BD.tamer())BD.hunts().filter(function(h){return !h.no;}).forEach(function(h){add('h',M.lair(h.id),BD.FOES[h.id].n,'You haven’t got this one','seek|'+h.id,'Hunt','z'+h.id);});
  if(G.side!=='curse')['tokyo','kyoto'].forEach(function(w){add('s',M.school(w),(w==='kyoto'?'Kyoto':'Tokyo')+' Jujutsu High',G.school===w?'You live here.':'The other ones.',null,null,w);});else add('x',M.base(),'Behind the sweet shop','You live here.',null,null,'base');
  if(G.f.tokita||G.week>3)add('t',M.shop(),'Mrs Tokita’s shop','Keys cut, shoes mended, and the rest of it.','shop','Look','shop',{free:1});
  BD.people().forEach(function(w){add('p',M.person(w.id),BD.WHO[w.id].n,w.s?'There’s something on their mind.':BD.WHO[w.id].d,'meet|'+w.id,w.s?'Talk':'Spend time',w.id);});
  add('x',m.home,G.clan==='none'?'Your parents’ house':'Home of the '+BD.CLANS[G.clan].n,M.fallen(G.clan)?'There’s nobody there any more.':'There’s always something in the fridge for you.',M.fallen(G.clan)?null:'home','Go home','home');
  if(G.done.court)[['Ikebukuro','Tokyo Colony No. 1'],['Shinjuku','Tokyo Colony No. 2'],['Sendai','Sendai Colony'],['Sakurajima','Sakurajima Colony']].forEach(function(g){add('g',M.town(g[0]),g[1],'The wall goes up into the clouds. There are ten of them. You know where four are.',null,null,g[0]);});
  return L;};
/* the n-th tile away from this one, always the same */
M.beside=function(i,n){return M.tiles.filter(function(t){return t.p!==47||M.tiles[i].p===47;}).sort(function(a,b){return M.km(a.i,i)-M.km(b.i,i);})[n].i;};
/* graves and things like that: they're there because of what happened */
var DEAD=[['nanamidead','Shibuya','Kento Nanami died here.'],['gorodead','Shibuya','Gorō died here.'],['mentordead','Shibuya','Your teacher died here.'],['junpeidead','Kawasaki','Junpei Yoshino died here.'],['maidead','#zenin','Mai Zenin died here.'],['gojodead','Shinjuku','Satoru Gojō died here.']];
M.traces=function(){var m=M.state(),G=BD.G;return m.tr.map(function(t){return {i:t[0],w:t[1],t:t[2]};}).concat(DEAD.filter(function(d){return G.f[d[0]];}).map(function(d){return {i:d[1][0]==='#'?M.seat[d[1].slice(1)]:M.town(d[1]),w:null,t:d[2],dead:1};}));};
/* ---- going for a look: every tile has been waiting for somebody, once ---- */
var SEE={c:[['You get off one stop too early and walk. A man’s selling umbrellas, and it isn’t raining yet.','yen-300'],['You eat something from a stand, standing up. You’d come back for that alone.','heal:25'],['On a wall somebody’s written WHO ELSE SEES THIS. There are nineteen ticks underneath. You make it twenty.','xp+20'],['You find a wallet, and its owner. They talk to you for an hour and a half about their cat.','yen+1200']],
m:[['It’s so quiet up here that you can hear your own cursed energy. It hums slightly off key.','xp+24'],['There’s a book in a box on the summit. You sign it. The last person wrote: fog.','heal:20'],['You sleep in a hut with two beekeepers. Neither of them asks what the bandage is for.','heal:35'],['A small shrine, a stone with moss on it, and a fresh mandarin. Somebody comes up here every day.','xp+20']],
s:[['You sit on the harbour wall until your trousers are wet. That was worth it.','heal:25'],['A fisherman gives you half of his catch, because you’ve got a face like his nephew.','yen+900'],['The sea’s put something down at your feet. It’s a shoe. You put it back.','xp+18'],['You write your name in the sand, and the tide takes it letter by letter. It leaves the last one.','xp+20']],
w:[['The cedars are standing so close together that it’s evening at noon. Nothing’s following you. You check four times.','xp+22'],['You lose the path and find a better one.','heal:20'],['There’s a swing hanging from a tree, a long way from any house. It isn’t moving. You’re very grateful for that.','xp+22'],['You pick up somebody’s lost dog. It’s lost you again by the next bend, but it knew the way.','heal:25']],
f:[['A bus stop between two rice fields. The next one’s on Thursday. You walk.','xp+18'],['An old woman asks you to hold her ladder. Then she asks you to eat with her.','heal:35'],['The scarecrows have all got the same jacket on. One of them’s got a name badge.','xp+20'],['You help to pull a tractor out of a ditch. You’re the only one who pulls it out by himself. Nobody says anything about it.','yen+1500']]};
M.canLook=function(i){var G=BD.G,m=M.state();if(m.at.indexOf(i)>=0)return 'You’ve been here';if(G.child)return G.child.age<5?'You aren’t allowed out alone':M.km(m.home,i)>14+G.child.age*6?'Too far for somebody your age':G.child.mv<1?'No time left this year':'';return M.can(i);};
M.look=function(i){var G=BD.G,m=M.state(),L=SEE[M.tiles[i].ter],s=L[hash(i+'s')%L.length];if(M.canLook(i))return null;var w=G.child?null:M.travel(i),ch;M.visit(i);if(G.child){G.child.mv--;ch=BD.grow(i%2?'body':'control',1);BD.save();return {r:G.child.age<9&&/Thursday|sleep|harbour/.test(s[0])?'You went further than ever before, and were home in time for supper.':s[0].replace('by himself','on their own'),chips:ch||[]};}
  G.act--;ch=[BD.fx(s[1])];if(s[1].indexOf('xp')<0)ch.push(BD.fx('xp+12'));if(w.yen)ch.push('Train: ¥'+w.yen.toLocaleString('en-GB'));BD.save();return {r:s[0].replace('by himself','on their own'),chips:ch.filter(Boolean)};};
M.goHome=function(){var m=M.state(),G=BD.G;if(M.fallen(G.clan)||!M.travel(m.home))return null;G.act--;G.hp=1;var T=G.clan==='none'?['Your mother’s put two cups out. She says that’s a coincidence.','Your father shows you the new tap. You admire it for as long as he needs.','You sleep in your old bed. Your feet stick out at the end.']:['They’ve laid a place for you. Nobody says since when.','The eldest wants to see your hands. “Hm,” they say. At home that’s a compliment.','You sleep behind a door that’s been keeping things out for three hundred years.'];var n=G.used.home=(G.used.home||0)+1,o=[BD.fx('xp+10')];BD.save();return {r:T[(n-1)%3],chips:['You’re well again'].concat(o)};};
/* what's played in a place leaves a trace */
var ch=BD.choose;BD.choose=function(i,res){var G=BD.G,id=G&&G.cur&&G.cur.s,r=ch.apply(BD,arguments);if(r&&r.end&&id&&!(G.child)&&M.where(id)!=null){var s=BD.SCENES[id];M.trace(M.where(id),s.t+'.');BD.save();}return r;};
/* the whole trip to a quest or a fight: false when it can't be done */
M.go=function(i){return !!M.travel(i);};
M.nestFoe=function(j){return M.state().nest[j]||null;};
})();
