/* Blood Domain: the picture at the top. Colour instead of silhouettes: techniques and domains rather than houses.
   BD.place(bg, still) gives the picture for a scene, --vista is the one behind the page headers and the title. Everything's drawn here, nothing's loaded. */
(function(){
var BD=window.BD,C={},seed=1;
function r(){seed=(seed*16807)%2147483647;return seed/2147483647;}
function f(x){return x.toFixed(1);}
function pt(x,y,a,d){return f(x+Math.cos(a)*d)+' '+f(y+Math.sin(a)*d);}
function lin(id,L,v){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="1">'+st(L)+'</linearGradient>';}
function rad(id,L){return '<radialGradient id="'+id+'">'+st(L)+'</radialGradient>';}
function st(L){return L.map(function(x){return '<stop offset="'+x[0]+'" stop-color="'+x[1]+'"'+(x[2]!=null?' stop-opacity="'+x[2]+'"':'')+'/>';}).join('');}
function dust(n,c,a){var o='',i;for(i=0;i<n;i++)o+='<circle cx="'+f(r()*400)+'" cy="'+f(r()*240)+'" r="'+f(.5+r()*1.7)+'" fill="'+c[i%c.length]+'" opacity="'+f((a||.5)+r()*.4)+'"/>';return o;}
/* a shard of light between two radii */
function shard(x,y,a,w,i,o,c,p){return '<path d="M'+pt(x,y,a-w,i)+'L'+pt(x,y,a,o)+'L'+pt(x,y,a+w,i)+'L'+pt(x,y,a,i*.82)+'Z" fill="'+c+'" opacity="'+f(p)+'"/>';}
function bolt(x,y,a,l,c,w){var d='M'+f(x)+' '+f(y),i,n=6;for(i=1;i<=n;i++){x+=Math.cos(a)*l/n+(r()-.5)*l*.16;y+=Math.sin(a)*l/n+(r()-.5)*l*.16;d+='L'+f(x)+' '+f(y);}return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';}
var M={
/* the Six Eyes */
eyes:function(x){var y=124,R=78,o='',i,a,B=['#ffffff','#c9f6ff','#7fe3ff','#38bdf8','#2f7df0','#a5b4ff'];
 var lid='M'+(x-190)+' '+(y+20)+'C'+(x-130)+' '+(y-74)+' '+(x-50)+' '+(y-96)+' '+(x+14)+' '+(y-88)+'C'+(x+92)+' '+(y-78)+' '+(x+150)+' '+(y-30)+' '+(x+186)+' '+(y+6)+'C'+(x+140)+' '+(y+62)+' '+(x+70)+' '+(y+90)+' '+(x-6)+' '+(y+88)+'C'+(x-84)+' '+(y+86)+' '+(x-140)+' '+(y+58)+' '+(x-190)+' '+(y+20)+'Z';
 o+='<defs>'+lin('ev0',[[0,'#3b1d8f'],[.45,'#1f3fc4'],[1,'#0c8fd6']])+rad('ev1',[[0,'#e9fdff'],[.2,'#9cf0ff'],[.45,'#35c3ff'],[.75,'#1d6bf0'],[1,'#1b2f9e']])+rad('ev2',[[0,'#8feaff',.95],[.6,'#39b6ff',.35],[1,'#39b6ff',0]])+lin('ev3',[[0,'#b9c7f5'],[.4,'#f4fbff'],[1,'#a9dcf5']],1)+'<clipPath id="evc"><path d="'+lid+'"/></clipPath></defs>';
 o+='<path d="M0 0h400v240H0z" fill="url(#ev0)"/><circle cx="'+x+'" cy="'+y+'" r="230" fill="url(#ev2)" opacity=".75"/>';
 for(i=0;i<26;i++){a=i/26*6.283+r()*.12;o+=shard(x,y,a,.025+r()*.03,120,250+r()*120,['#ff7bd5','#8ff3ff','#b79bff','#ffffff'][i%4],.25+r()*.3);}
 o+=dust(50,['#fff','#9ff0ff','#ffb3ec']);
 o+='<path d="'+lid+'" fill="url(#ev3)"/><g clip-path="url(#evc)"><circle cx="'+x+'" cy="'+y+'" r="'+(R+26)+'" fill="url(#ev2)"/><circle cx="'+x+'" cy="'+y+'" r="'+(R+4)+'" fill="#14206e"/><circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="url(#ev1)"/>';
 for(i=0;i<54;i++){a=i/54*6.283;o+=shard(x,y,a+r()*.05,.04+r()*.03,R*(.34+r()*.1),R*(.72+r()*.26),B[i%6],.35+r()*.45);}
 for(i=0;i<40;i++){a=r()*6.283;o+=shard(x,y,a,.05,R*(.62+r()*.1),R*(.9+r()*.08),['#eafcff','#ff9be0','#6fd6ff','#8a7bff'][i%4],.3+r()*.4);}
 for(i=0;i<7;i++){a=i*.9+.3;o+='<ellipse cx="'+f(x+Math.cos(a)*R*.66)+'" cy="'+f(y+Math.sin(a)*R*.66)+'" rx="'+f(9+r()*9)+'" ry="'+f(4+r()*4)+'" fill="#fff" opacity=".55"/>';}
 o+='<circle cx="'+x+'" cy="'+y+'" r="'+R*.3+'" fill="#0b1452"/><circle cx="'+x+'" cy="'+y+'" r="'+R*.3+'" fill="none" stroke="#c9fbff" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="'+R*.13+'" fill="#4fd8ff"/><ellipse cx="'+(x-26)+'" cy="'+(y-34)+'" rx="17" ry="11" fill="#fff" transform="rotate(-28 '+(x-26)+' '+(y-34)+')"/><circle cx="'+(x+30)+'" cy="'+(y+30)+'" r="6" fill="#fff" opacity=".9"/><path d="M'+(x-190)+' '+(y-30)+'C'+(x-90)+' '+(y-84)+' '+(x+90)+' '+(y-84)+' '+(x+186)+' '+(y-14)+'V0H'+(x-190)+'Z" fill="#1a2a8a" opacity=".28"/></g>';
 o+='<path d="'+lid+'" fill="none" stroke="#101a5c" stroke-width="5"/>';
 for(i=0;i<19;i++){var t=i/18,lx=x-176+t*350,ly=y+14-Math.sin(Math.PI*(.06+t*.9))*103,k=(t-.5)*1.5-1.57,l=30+r()*18,w=6;o+='<path d="M'+f(lx-w)+' '+f(ly+4)+'Q'+f(lx+Math.cos(k)*l*.5-5)+' '+f(ly+Math.sin(k)*l*.6)+' '+f(lx+Math.cos(k)*l)+' '+f(ly+Math.sin(k)*l)+'Q'+f(lx+Math.cos(k)*l*.5+7)+' '+f(ly+Math.sin(k)*l*.4)+' '+f(lx+w)+' '+f(ly+4)+'Z" fill="'+(i%3?'#fff':'#d5ecff')+'"/>';}
 return o;},
/* blue, red, and what comes of it */
purple:function(){var o='<defs>'+lin('pu0',[[0,'#0e2fa8'],[.5,'#5a1fb8'],[1,'#c4154f']])+rad('pu1',[[0,'#fff'],[.25,'#f3c6ff'],[.55,'#b44bff'],[1,'#7a1fff',0]])+rad('pu2',[[0,'#e6fbff'],[.35,'#4cc4ff'],[1,'#1c6bff',0]])+rad('pu3',[[0,'#fff0e6'],[.35,'#ff5a5a'],[1,'#ff1f4b',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#pu0)"/>',i,a;
 for(i=0;i<34;i++){a=i/34*6.283+r()*.1;o+=shard(200,122,a,.03+r()*.04,70,190+r()*120,['#ffb8f4','#9be8ff','#ffd1a8','#fff'][i%4],.2+r()*.35);}
 o+='<circle cx="82" cy="128" r="78" fill="url(#pu2)"/><circle cx="318" cy="116" r="78" fill="url(#pu3)"/>';
 for(i=0;i<5;i++)o+='<ellipse cx="82" cy="128" rx="'+(30+i*11)+'" ry="'+(9+i*4)+'" transform="rotate('+(i*36)+' 82 128)" fill="none" stroke="#c9f6ff" stroke-width="2" opacity=".7"/>'+bolt(318,116,i*1.26,62,'#ffd9c9',2.5);
 o+='<circle cx="200" cy="122" r="112" fill="url(#pu1)"/><circle cx="200" cy="122" r="40" fill="#fff" opacity=".85"/>';for(i=0;i<9;i++)o+=bolt(200,122,i*.7,96+r()*30,i%2?'#fff':'#e9a8ff',3);return o+dust(44,['#fff','#ffb8f4','#9be8ff']);},
/* a dog made of night and one made of light, and the rabbits */
shadows:function(){var o='<defs>'+lin('sh0',[[0,'#0b5d6b'],[.5,'#2a7f8f'],[1,'#f2b25c']],1)+rad('sh1',[[0,'#fffbe0'],[.6,'#ffe08a'],[1,'#ffb347',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#sh0)"/><circle cx="200" cy="112" r="104" fill="url(#sh1)"/><circle cx="200" cy="112" r="62" fill="#fff3c0"/>',i;
 /* a wolf's head from the front: c fur, d the darker side, l the light parts, e eyes */
 function dog(c,d,l,e,t){return '<g transform="'+t+'"><path d="M-62 130L-74 60-58 20-60-62-26-26 0-32 26-26 60-62 58 20 74 60 62 130z" fill="'+c+'"/><path d="M0-32L26-26 60-62 58 20 74 60 62 130H0z" fill="'+d+'"/><path d="M-52-42l18 20-16 18zM52-42L34-22l16 18z" fill="'+l+'"/><path d="M-58 20l26 12 14 34-34 6-18-16zM58 20L32 32 18 66l34 6 18-16z" fill="'+l+'"/><path d="M0-26l9 22-9 34-9-34z" fill="'+l+'"/><path d="M-20 34L0 22l20 12 6 26L0 84l-26-24z" fill="'+l+'"/><path d="M-12 48h24L0 62z" fill="#0c0a18"/><path d="M0 62v8M-18 66L0 72l18-6" stroke="#0c0a18" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-44 4l30 16-24 4zM44 4L14 20l24 4z" fill="'+e+'"/></g>';}
 for(i=0;i<9;i++)o+='<path d="M'+(i*52-20)+' 240q'+(10+r()*14)+' -60 34 -'+f(20+r()*30)+'q6 30 30 60z" fill="#0d3e4c" opacity=".7"/>';
 o+=dog('#2b2660','#191640','#6d5ad0','#ff4f6d','translate(94 118) rotate(5)')+dog('#ffffff','#d3e4f7','#f4b8c6','#2f9bff','translate(306 118) rotate(-5)');
 [[176,206,1],[214,214,.8],[196,184,.7]].forEach(function(q){o+='<g transform="translate('+q[0]+' '+q[1]+') scale('+q[2]+')"><path d="M-9-10c-9-26-3-36 3-36s9 18 6 34c3-16 6-34 12-34s9 12 0 36c14 10 11 34-10 34s-25-24-11-34z" fill="#fff"/><circle cx="-4" cy="4" r="3" fill="#e0263a"/><circle cx="8" cy="4" r="3" fill="#e0263a"/></g>';});return o+dust(30,['#fff','#ffe08a']);},
/* a field of flowers */
bloom:function(){var o='<defs>'+lin('bl0',[[0,'#4fb7e8'],[.5,'#ffc2dc'],[1,'#ffe9b0']],1)+'</defs><path d="M0 0h400v240H0z" fill="url(#bl0)"/><circle cx="306" cy="62" r="38" fill="#fff6d0"/><circle cx="306" cy="62" r="54" fill="#fff6d0" opacity=".35"/><path d="M0 164q90-50 200-16t200-22v114H0z" fill="#5fbf8f"/><path d="M0 194q120-40 220-8t180-14v68H0z" fill="#2f9a72"/><path d="M-10 0C60 30 110 24 156 62c-40-8-60 4-96-6 24 22 30 40 26 66C62 84 26 60-10 56z" fill="#6a3a4a"/>',i,j,x,y,s;
 function fl(x,y,s,c,m){var q='';for(j=0;j<5;j++)q+='<ellipse cx="0" cy="-8" rx="5.500" ry="9" transform="rotate('+j*72+')" fill="'+c+'"/>';return '<g transform="translate('+f(x)+' '+f(y)+') scale('+f(s)+') rotate('+f(r()*70)+')">'+q+'<circle r="4" fill="'+m+'"/></g>';}
 for(i=0;i<46;i++){x=r()*170-6;y=r()*(92-x*.2);o+=fl(x,y,.6+r()*.7,['#ff8fbf','#ffd0e4','#ff6fa8'][i%3],'#ffe27a');}
 for(i=0;i<54;i++){y=166+r()*78;s=.35+(y-160)/70;o+=fl(r()*400,y,s,['#ff5f8f','#fff','#ffb02e','#b06cff','#ff7a59'][i%5],i%5===1?'#ffb02e':'#fff3b0');}
 for(i=0;i<26;i++)o+='<ellipse cx="'+f(r()*400)+'" cy="'+f(30+r()*130)+'" rx="5" ry="2.800" transform="rotate('+f(r()*40)+')" fill="#ff8fbf" opacity=".85"/>';return o;},
/* open */
flame:function(){var o='<defs>'+lin('fl0',[[0,'#5a0f6b'],[.5,'#d92b4b'],[1,'#ff9a2e']],1)+rad('fl1',[[0,'#fffbe0'],[.4,'#ffd34d'],[1,'#ff7a1f',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#fl0)"/><circle cx="200" cy="140" r="150" fill="url(#fl1)" opacity=".9"/>',i,L=[['#ff5a1f',18,150,58],['#ff9a2e',20,108,50],['#ffd34d',17,72,40],['#fff6c8',13,40,28]];
 L.forEach(function(q){for(i=0;i<=q[1];i++){var x=i/q[1]*420-10,h=q[2]*(.55+r()*.6),w=q[3]*.5;o+='<path d="M'+f(x-w)+' 244C'+f(x-w*1.2)+' '+f(244-h*.5)+' '+f(x-w*.1)+' '+f(244-h*.6)+' '+f(x+(r()-.5)*26)+' '+f(244-h)+'C'+f(x+w*.3)+' '+f(244-h*.55)+' '+f(x+w*1.3)+' '+f(244-h*.45)+' '+f(x+w)+' 244Z" fill="'+q[0]+'" opacity=".92"/>';}});
 return o+dust(50,['#ffe27a','#fff','#ff9a5a'],.6);},
/* ice, and everything that's in it */
ice:function(){var o='<defs>'+lin('ic0',[[0,'#8b6cff'],[.45,'#5fc8ff'],[1,'#e6fbff']],1)+'</defs><path d="M0 0h400v240H0z" fill="url(#ic0)"/>',i,x,h,w;
 for(i=0;i<5;i++)o+='<path d="M0 '+(20+i*17)+'Q100 '+f(r()*60)+' 200 '+(34+i*14)+'T400 '+(14+i*18)+'" stroke="'+['#a8ffd9','#ffb3f0','#9df3ff'][i%3]+'" stroke-width="'+(16-i*2)+'" fill="none" opacity=".4"/>';
 for(i=0;i<30;i++){x=r()*400;h=50+r()*130;w=12+r()*18;o+='<path d="M'+f(x)+' '+f(240-h)+'L'+f(x+w)+' '+f(240-h*.66)+'L'+f(x+w*.8)+' 244H'+f(x-w*.8)+'L'+f(x-w)+' '+f(240-h*.72)+'Z" fill="'+['#dff8ff','#8fdcff','#b9a8ff','#ffffff','#5fb4f5'][i%5]+'" opacity=".82"/><path d="M'+f(x)+' '+f(240-h)+'L'+f(x+w)+' '+f(240-h*.66)+'L'+f(x+w*.2)+' 244Z" fill="#3f7fe0" opacity=".28"/>';}
 return o+dust(50,['#fff'],.6);},
/* the sea that belongs to somebody, with fish in it */
sea:function(){var o='<defs>'+lin('se0',[[0,'#ffb36b'],[.34,'#ff7fa0'],[.5,'#4fd6d0'],[1,'#0b5fa8']],1)+'</defs><path d="M0 0h400v240H0z" fill="url(#se0)"/><circle cx="270" cy="74" r="46" fill="#fff2b8"/><circle cx="270" cy="74" r="64" fill="#fff2b8" opacity=".3"/>',i,x,y;
 for(i=0;i<5;i++){y=104+i*26;o+='<path d="M-20 '+y;for(x=-20;x<420;x+=40)o+='q20 -'+(22-i*2)+' 40 0';o+='V250H-20z" fill="'+['#7ff0e0','#35cfd0','#1fa9cf','#1481bd','#0c5c9c'][i]+'" opacity=".9"/><path d="M-20 '+(y+1);for(x=-20;x<420;x+=40)o+='q20 -'+(22-i*2)+' 40 0';o+='" stroke="#fff" stroke-width="3" fill="none" opacity=".75"/>';}
 [[92,150,1.15,'#ff6a3d','#fff',-18],[300,188,1,'#fff','#ff4f5f',14],[196,206,.8,'#ffb02e','#fff',-8]].forEach(function(q){o+='<g transform="translate('+q[0]+' '+q[1]+') rotate('+q[5]+') scale('+q[2]+')"><path d="M-46 0C-20-24 24-20 44 0 24 20-20 24-46 0z" fill="'+q[3]+'"/><path d="M40 0c14-18 26-20 34-16-8 8-8 24 0 32-8 4-20 2-34-16z" fill="'+q[3]+'"/><path d="M-20-14q14 12 4 28 20 0 26-12T-4-18zM20-10q10 8 4 18l14-6z" fill="'+q[4]+'"/><circle cx="-32" cy="-4" r="3.500" fill="#102040"/><path d="M-6-18q12-14 26-10-4 10-10 13z" fill="'+q[4]+'" opacity=".85"/></g>';});return o+dust(34,['#fff','#fff2b8'],.6);},
/* everything at once, for ever */
void:function(){var o='<defs>'+lin('vo0',[[0,'#1b1464'],[.5,'#6a1fa8'],[1,'#0f7fc0']])+rad('vo1',[[0,'#05060f'],[.3,'#05060f'],[.34,'#fff'],[.42,'#9be8ff'],[.6,'#ff7bd5',.75],[1,'#6a1fa8',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#vo0)"/>',i,a,d,j;
 for(j=0;j<5;j++){d='';for(i=0;i<46;i++){a=i*.16+j*1.256;d+=(i?'L':'M')+f(200+Math.cos(a)*(46+i*5))+' '+f(118+Math.sin(a)*(30+i*3.1));}o+='<path d="'+d+'" stroke="'+['#ff7bd5','#7fe3ff','#ffd36b','#b79bff','#7dffcf'][j]+'" stroke-width="'+(15-j*2)+'" fill="none" stroke-linecap="round" opacity=".55"/>';}
 o+=dust(90,['#fff','#ffe9a8','#9be8ff','#ffb3ec'],.5)+'<ellipse cx="200" cy="118" rx="140" ry="98" fill="url(#vo1)"/><ellipse cx="200" cy="118" rx="168" ry="26" transform="rotate(-14 200 118)" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>';return o;},
/* a street with every lantern lit */
lights:function(){var o='<defs>'+lin('li0',[[0,'#2b1a7a'],[.55,'#a82f8f'],[1,'#ff8a5a']],1)+rad('li1',[[0,'#fff3b0',.95],[1,'#ffb02e',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#li0)"/>',i,x,y,s,c;
 for(i=0;i<22;i++){x=r()*400;y=130+r()*110;s=14+r()*30;o+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(s)+'" fill="'+['#ff5fa8','#ffb02e','#5fe0ff','#9b6cff'][i%4]+'" opacity=".34"/>';}
 o+='<path d="M0 34Q100 84 200 40T400 30M0 96Q110 140 210 100T400 92" stroke="#1b0f4a" stroke-width="3" fill="none"/>';
 [[30,48],[84,62],[140,58],[196,42],[252,30],[312,24],[370,28],[18,104],[72,118],[130,122],[188,110],[246,92],[306,86],[366,90]].forEach(function(q,i){c=['#ff3f5f','#ffc23d','#fff1d0','#3fd0c8'][i%4];s=i<7?1.15:.9;o+='<circle cx="'+q[0]+'" cy="'+(q[1]+20)+'" r="36" fill="url(#li1)" opacity=".7"/><g transform="translate('+q[0]+' '+q[1]+') scale('+s+')"><path d="M-9 0h18v5H-9zM-9 36h18v5H-9z" fill="#1b0f4a"/><path d="M-11 5h22q12 15 0 31h-22q-12-16 0-31z" fill="'+c+'"/><path d="M-16 14h32M-18 21h36M-16 28h32" stroke="#1b0f4a" stroke-width="1.300" opacity=".35"/></g>';});return o+dust(40,['#fff','#ffe27a'],.5);},
/* red and black, for a millionth of a second */
spark:function(){var o='<defs>'+lin('sp0',[[0,'#ffb02e'],[.5,'#ff3f6b'],[1,'#7a1fd0']])+rad('sp1',[[0,'#fff'],[.3,'#ffe27a'],[1,'#ff3f6b',0]])+'</defs><path d="M0 0h400v240H0z" fill="url(#sp0)"/>',i,a;
 for(i=0;i<36;i++){a=i/36*6.283+r()*.1;o+=shard(210,120,a,.03+r()*.05,60,210+r()*120,['#fff','#ffe27a','#5fe0ff','#ff9be0'][i%4],.25+r()*.4);}
 o+='<circle cx="210" cy="120" r="96" fill="url(#sp1)"/>';function zig(a,l,w,c,k){var L=[],Q=[],n=6,j,d=0,v,q=seed;seed=k;for(j=0;j<=n;j++){d=l*Math.min(1,(j+(j&&j<n?r()*.7-.35:0))/n);v=(r()<.75?(j%2?1:-1):0)*(j?4+r()*15:0);var x=210+Math.cos(a)*d-Math.sin(a)*v,y=120+Math.sin(a)*d+Math.cos(a)*v,t=w*(1-j/n);L.push(f(x-Math.sin(a)*t)+' '+f(y+Math.cos(a)*t));Q.unshift(f(x+Math.sin(a)*t)+' '+f(y-Math.cos(a)*t));}seed=q;return '<path d="M'+L.concat(Q).join('L')+'Z" fill="'+c+'"/>';}
 for(i=0;i<13;i++){a=i*.483+r()*.14;var l=120+r()*110,k=Math.floor(r()*9e5)+3;o+=zig(a,l,10,'#1a0614',k)+zig(a,l*.94,4,i%3?'#ff2a4f':'#fff',k);}o+='<circle cx="210" cy="120" r="30" fill="#1a0614"/><circle cx="210" cy="120" r="17" fill="#fff"/>';return o+dust(36,['#fff','#ffe27a'],.6);}};
var FOR={city:'eyes',station:'lights',shop:'lights',school:'spark',pool:'sea',sea:'sea',mountain:'bloom',yard:'bloom',house:'shadows',bridge:'purple',ruin:'purple',crater:'flame',court:'flame',snow:'ice'};
/* the city has more than one face: every scene keeps its own, in its fights as well */
var CITY=['eyes','purple','lights','void'];
function town(){var s=BD.G&&BD.G.cur&&BD.G.cur.s||'',h=0,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%997;return CITY[h%4];}
function pic(k,x){var n=k+(x||'');if(!C[n]){seed=7+k.length*131;C[n]=M[k](x||200);}return C[n];}
BD.VIEWS=M;BD.VIEWFOR=FOR;
/* still: time's standing still, or there's a fight. The picture goes deeper, so that what's standing in front of it stands out */
BD.place=function(bg,still){return '<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+pic(!bg||bg==='city'||!FOR[bg]?town():FOR[bg])+(still?'<path d="M0 0h400v240H0z" fill="#12072e" opacity=".34"/>':'')+'</svg>';};
document.documentElement.style.setProperty('--vista','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240">'+pic('eyes',290)+'</svg>')+'")');
BD.seal=function(){return '<svg class="seal" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+pic('eyes')+'</svg>';};
})();
