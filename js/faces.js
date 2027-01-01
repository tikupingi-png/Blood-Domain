/* Blood Domain: drawn faces and the scenery behind the top of the screen. Both drawing tools come from Shindai (avatar.js, vista.js), without anything that belongs to that world.
   BD.face('me' | person id, {view, cls, alt}) gives an <img>; BD.faceOf(options) draws any face; the player's own choices are in BD.G.av. */
(function(){
'use strict';
var BD=window.BD;
const INK='#1c1418';
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const dark=(h,t=.3)=>mix(h,'#120a1c',t),light=(h,t=.3)=>mix(h,'#ffffff',t);
const SKIN=[['#fbe0c8','#e8b596'],['#f4cba6','#d9a078'],['#dba679','#b87d54'],['#a86f49','#7f4d31'],['#7b4e34','#583423']];
const VIL={none:{bg:['#7d2430','#2c0b12'],cloth:'#2a1418',kanji:'',kage:'#6d0f1a',vest:'#4a2a2e'}};
const SIGN={none:''};
/* a line of hair: first point, then [x,y,bulge]; the bulge bends the strand to one side */
function strand(p){let d=`M${p[0][0]} ${p[0][1]}`;for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],b=c[2]||0,mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2;d+=b?` Q${(mx-(c[1]-a[1])*b).toFixed(1)} ${(my+(c[0]-a[0])*b).toFixed(1)} ${c[0]} ${c[1]}`:` L${c[0]} ${c[1]}`;}return d+' Z';}
const mir=p=>p.map((q,i)=>[400-q[0],q[1],-(q[2]||0)]);
/* back = behind the head, top = the skull down to the hairline, over = strands that fall over the headband, side = beside the face, in = drawn lines and lighter strands on the top */
const CAP='M100 206 C84 104 132 46 200 46 C268 46 316 104 300 206 ';
const fan=(p)=>strand(p);
const H={
  /* short in front, swept up and back behind: two long strands frame the face */
  duck:{back:[fan([[110,262],[70,268,-.12],[96,232,.1],[46,222,-.14],[88,196,.08],[34,170,-.14],[90,158,.06],[44,110,-.16],[108,112,.05],[86,48,-.14],[142,70,.05],[160,18,-.1],[192,52,.05],[236,4,-.18],[244,50,.05],[314,18,-.2],[288,76,.06],[352,72,-.18],[312,122,.06],[370,140,-.16],[312,172,.06],[360,208,-.14],[304,218,.06],[334,256,-.12],[290,262]])],
    top:CAP+'C296 176 284 150 268 128 L262 160 L240 112 L228 150 L204 98 L190 146 L172 106 L160 150 L140 118 C122 146 108 176 100 206 Z',
    over:['M196 70 C176 88 164 118 166 176 C176 158 182 146 190 136 C188 156 190 170 196 186 C204 150 212 116 210 78 Z','M206 72 C222 92 236 118 238 166 C230 154 224 146 218 138 C216 116 210 92 200 78 Z'],
    side:['M190 60 C142 62 102 98 96 176 C93 216 98 256 110 292 C112 272 114 258 119 246 C121 262 125 272 131 282 C130 240 136 206 148 180 C160 152 180 118 196 82 Z','M210 60 C258 62 298 98 304 176 C307 216 302 256 290 292 C288 272 286 258 281 246 C279 262 275 272 269 282 C270 240 264 206 252 180 C240 152 220 118 204 82 Z']},
  /* thick strands standing up, leaning to one side */
  spiky:{back:[fan([[108,250],[70,244,-.1],[98,214,.08],[44,196,-.12],[92,172,.06],[36,132,-.14],[96,130,.05],[56,66,-.14],[122,84,.05],[122,12,-.12],[168,52,.05],[196,-6,-.14],[214,42,.05],[272,-2,-.2],[262,56,.05],[338,30,-.2],[298,96,.05],[364,104,-.18],[308,146,.05],[366,178,-.16],[306,196,.06],[346,234,-.12],[292,250]])],
    top:'M100 206 C88 150 96 108 118 84 L112 62 L142 66 L150 34 L180 56 L206 18 L222 52 L262 28 L262 66 L300 66 L286 92 C306 122 310 160 300 206 C298 186 292 168 284 154 L272 172 L258 134 L240 168 L222 124 L204 166 L184 126 L166 168 L148 134 L132 172 L118 150 C108 168 102 186 100 206 Z',
    over:['M150 92 C138 122 134 150 140 196 C150 174 160 156 172 142 C174 160 178 174 186 188 C192 152 190 120 182 88 Z','M196 84 C206 118 216 146 236 188 C242 164 244 140 236 116 C252 134 262 154 268 182 C276 150 268 112 246 86 Z'],
    side:['M108 132 C94 170 94 218 108 262 C111 240 114 226 121 212 C124 224 127 232 132 240 C126 204 128 170 136 140 Z','M292 132 C306 170 306 218 292 262 C289 240 286 226 279 212 C276 224 273 232 268 240 C274 204 272 170 264 140 Z']},
  long:{back:['M100 150 C82 230 88 330 72 440 C94 456 118 452 134 440 L266 440 C282 452 306 456 328 440 C312 330 318 230 300 150 Z'],
    top:CAP+'C290 150 262 104 206 84 L200 96 L194 84 Q138 104 100 206 Z',over:['M198 78 C168 98 146 132 140 178 C152 168 160 158 166 148 C167 160 170 168 175 176 C182 146 192 118 202 96 Z','M202 78 C228 94 250 122 260 160 C250 154 242 146 236 138 C234 148 231 154 226 160 C220 132 210 110 198 96 Z'],
    side:['M198 54 C144 56 98 92 94 178 C92 240 92 300 102 360 C110 336 114 318 118 298 C121 318 125 330 130 344 C128 300 122 264 125 234 C130 196 160 136 204 88 Z','M202 54 C256 56 302 92 306 178 C308 240 308 300 298 360 C290 336 286 318 282 298 C279 318 275 330 270 344 C272 300 278 264 275 234 C270 196 240 136 196 88 Z']},
  tail:{back:[fan([[160,72],[112,56,-.14],[150,40,.05],[116,2,-.14],[168,18,.05],[168,-26,-.1],[198,8,.05],[226,-30,-.14],[232,14,.05],[282,-4,-.18],[250,38,.05],[292,48,-.16],[242,74]])],
    top:CAP+'C298 176 292 154 280 140 L268 154 L254 128 L240 146 L224 120 L208 140 L194 118 L178 142 L162 122 L150 148 L134 134 L122 152 C110 168 104 186 100 206 Z',over:[],
    side:['M102 184 C98 212 102 234 110 246 C116 228 117 210 114 190 Z','M298 184 C302 212 298 234 290 246 C284 228 283 210 286 190 Z'],in:'M140 132 Q156 88 188 56 M172 122 Q180 86 194 54 M224 118 Q218 84 206 54 M258 128 Q244 86 214 56'},
  side:{back:['M226 40 C304 4 376 72 362 192 C356 284 370 352 338 434 C324 404 318 382 316 352 C306 382 298 394 286 402 C300 300 300 200 262 90 Z'],
    top:CAP+'C292 150 264 98 214 82 C164 96 118 134 100 206 Z',over:[],
    side:['M236 56 C160 40 94 88 92 190 C90 250 100 300 122 334 C126 322 128 314 130 306 C136 320 146 328 158 330 C166 322 170 316 170 306 C156 250 178 160 244 90 Z','M296 160 C308 206 308 250 296 300 C288 270 286 240 284 200 Z'],lines:'M222 72 C160 110 130 180 132 300 M206 66 C146 92 112 150 110 260'},
  /* straight fringe, hair to the chin */
  bob:{back:['M98 130 C70 220 74 300 88 356 C108 366 126 358 140 344 L260 344 C274 358 292 366 312 356 C326 300 330 220 302 130 Z'],
    top:CAP+'L286 190 L114 190 Z',
    over:['M112 128 C104 156 104 182 110 208 L128 198 L136 212 L154 200 L166 214 L184 202 L198 216 L212 202 L230 214 L242 200 L262 212 L270 198 L290 208 C296 182 296 156 288 128 Q200 84 112 128 Z'],
    side:['M108 126 C86 186 84 264 92 346 C106 352 122 348 132 336 C118 290 116 240 124 190 Z','M292 126 C314 186 316 264 308 346 C294 352 278 348 268 336 C282 290 284 240 276 190 Z'],lines:'M152 112 Q144 152 148 192 M200 100 V204 M248 112 Q256 152 250 192'},
  /* a mane, untidy to the shoulders */
  wild:{back:[fan([[126,318],[84,340,-.1],[98,298,.08],[46,308,-.12],[82,262,.06],[22,254,-.12],[76,220,.05],[18,184,-.14],[82,176,.05],[30,108,-.14],[96,120,.05],[70,40,-.14],[130,72,.05],[138,2,-.12],[176,44,.05],[212,-14,-.16],[226,40,.05],[292,2,-.2],[276,62,.05],[350,46,-.2],[306,112,.05],[380,122,-.18],[316,166,.05],[382,204,-.16],[318,218,.05],[366,268,-.14],[308,266,.05],[332,318,-.12],[276,316]])],
    top:'M100 206 C86 148 94 106 116 82 L106 58 L140 64 L144 28 L180 54 L204 12 L224 52 L268 26 L264 66 L304 68 L288 94 C308 124 312 160 300 206 L286 158 L268 188 L254 140 L234 182 L214 132 L194 182 L176 136 L156 186 L142 144 L122 188 L112 158 Z',
    over:['M140 96 C124 128 120 158 130 204 C140 182 150 164 162 150 C164 168 168 182 176 196 C184 160 182 126 174 90 Z','M186 86 C192 122 204 152 222 196 C230 170 232 146 226 120 C244 140 256 162 264 194 C274 158 266 116 242 88 Z'],
    side:['M108 130 C88 182 88 246 104 308 C108 284 111 268 118 252 C121 268 126 280 133 290 C126 238 126 186 138 142 Z','M292 130 C312 182 312 246 296 308 C292 284 289 268 282 252 C279 268 274 280 267 290 C274 238 274 186 262 142 Z']},
  buns:{back:['M60 80 C56 40 86 16 120 24 C152 32 162 70 146 98 C128 124 92 126 74 110 C64 102 60 92 60 80Z','M340 80 C344 40 314 16 280 24 C248 32 238 70 254 98 C272 124 308 126 326 110 C336 102 340 92 340 80Z'],
    top:CAP+'C296 170 280 142 252 128 C230 118 212 104 200 86 C188 104 170 118 148 128 C120 142 104 170 100 206 Z',
    over:['M200 74 C186 104 160 124 132 134 C126 156 126 176 132 200 C138 184 146 172 156 164 C158 174 162 182 168 190 C176 158 192 126 206 92 Z','M200 74 C214 104 240 124 268 134 C274 156 274 176 268 200 C262 184 254 172 244 164 C242 174 238 182 232 190 C224 158 208 126 194 92 Z'],
    side:['M110 150 C96 200 96 256 106 316 C112 286 116 246 122 196 Z','M290 150 C304 200 304 256 294 316 C288 286 284 246 278 196 Z'],bands:1},
  /* cropped, brushed forward */
  crop:{back:[],top:'M100 206 C88 156 94 108 122 78 L116 66 L142 66 L150 46 L174 58 L196 36 L212 54 L242 40 L248 62 L278 60 L276 80 C306 108 312 156 300 206 C299 186 294 168 286 156 L274 160 L262 138 L246 154 L230 130 L212 150 L196 128 L180 150 L162 132 L150 154 L134 140 L122 158 C108 168 102 186 100 206 Z',over:[],
    side:['M101 190 C97 214 102 232 109 242 C115 226 115 210 113 192 Z','M299 190 C303 214 298 232 291 242 C285 226 285 210 287 192 Z'],in:'M150 128 Q158 100 172 78 M196 122 Q202 96 214 72 M240 126 Q246 104 256 84'},
  baby:{back:[],top:'M108 172 C98 116 140 74 200 74 C260 74 302 116 292 172 C284 144 262 118 232 112 C238 122 238 130 232 138 C222 122 206 114 190 114 C194 124 192 132 184 138 C178 126 166 120 154 124 C130 134 114 150 108 172 Z',over:[],side:['M186 82 C176 52 190 28 218 34 C206 38 204 46 210 50 C222 44 234 50 236 62 C226 60 220 64 220 70 C226 74 228 80 226 86 Z']}};
/* more hair: curls, locs and braids are put together out of small round pieces, the rest is cut by hand */
/* an edge made of bumps: pts on an ellipse, every bump an arc that bulges outwards */
function cloud(cx,cy,rx,ry,n,a0=0,a1=360){let d='';for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180,w=i%2?1.03:.97,x=cx+Math.cos(a)*rx*w,y=cy+Math.sin(a)*ry*w,r=(rx+ry)*Math.PI*Math.abs(a1-a0)/360/n*.56;d+=i?` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`:`M${x.toFixed(1)} ${y.toFixed(1)}`;}return d;}
const curl=(L)=>L.map(([x,y,r])=>`M${x-r} ${y} a${r} ${r*.8} 0 1 1 ${r} ${r*.7}`).join(' ');
/* a strand with a round end that hangs from x,y down to x2,y2 */
const loc=(x,y,x2,y2,w=9)=>`M${x-w} ${y} C${x-w-2} ${(y+y2)/2} ${x2-w-3} ${(y+y2)/2} ${x2-w} ${y2} Q${x2} ${y2+w*1.5} ${x2+w} ${y2} C${x2+w+3} ${(y+y2)/2} ${x+w+2} ${(y+y2)/2} ${x+w} ${y}Z`;
/* a plait: n pieces that get smaller, and a tuft */
const plait=(x,y,x2,y2,n,w)=>{let l=`M${x-w*.6} ${y}`,r='',t=i=>i/n;const P=i=>[x+(x2-x)*t(i)+Math.sin(t(i)*3)*6,y+(y2-y)*t(i),w*(1-t(i)*.35)];for(let i=0;i<n;i++){const [a,b,c]=P(i+.5),[d,e,f]=P(i+1);l+=` Q${(a-c*1.5).toFixed(1)} ${b.toFixed(1)} ${(d-f*.6).toFixed(1)} ${e.toFixed(1)}`;r=` Q${(a+c*1.5).toFixed(1)} ${b.toFixed(1)} ${(P(i)[0]+P(i)[2]*.6).toFixed(1)} ${P(i)[1].toFixed(1)}`+r;}const [a,b,c]=P(n);return l+` L${a-c} ${b+20} L${a} ${b+40} L${a+c} ${b+22} L${a+c*.6} ${b}`+r+'Z';};
const plin=(x,y,x2,y2,n,w)=>Array.from({length:n},(_,i)=>{const t=(i+.15)/n,u=(i+.95)/n,X=q=>x+(x2-x)*q+Math.sin(q*3)*6,Y=q=>y+(y2-y)*q,m=i%2?1:-1;return `M${X(t)-m*w*.8} ${Y(t)} Q${X(t)} ${Y(u)} ${X(u)+m*w*.5} ${Y(u)}`;}).join(' ');
const PART=CAP+'C294 168 276 132 206 92 L200 76 L194 92 C124 132 106 168 100 206 Z',BACK=CAP+'C296 168 276 134 240 126 Q200 116 160 126 C124 134 104 168 100 206 Z';
const BLUNT='M104 206 C100 150 120 96 200 90 C280 96 300 150 296 206 L278 202 L270 196 L248 201 L240 194 L222 201 L214 194 L200 201 L186 194 L178 201 L160 194 L152 201 L130 196 L122 202 Z';
const TWO=(a,b)=>[a,b];
Object.assign(H,{
  buzz:{back:[],top:CAP+'C297 184 292 160 284 146 L268 140 Q200 122 132 140 L116 146 C108 160 103 184 100 206 Z',over:[],side:[],flat:1},
  slick:{back:[],top:BACK,over:[],side:['M101 192 C98 214 102 232 109 242 C115 226 115 210 113 190 Z','M299 192 C302 214 298 232 291 242 C285 226 285 210 287 190 Z'],in:'M128 150 Q140 92 176 60 M156 130 Q166 84 190 54 M184 122 Q188 84 198 50 M216 122 Q212 84 206 50 M244 130 Q234 84 212 54 M272 150 Q260 92 226 60'},
  undercut:{back:[],top:'M112 150 C96 92 130 34 196 30 C262 22 318 62 312 128 C308 152 302 170 290 186 C292 166 288 150 278 138 C256 168 214 176 168 158 C148 152 128 148 112 150 Z',over:['M176 50 C236 46 292 84 300 150 C304 186 296 214 280 234 C282 200 272 170 246 150 C222 132 196 104 176 50 Z'],side:[],cut:1,in:'M140 136 Q150 76 208 46 M176 152 Q176 92 228 52'},
  mohawk:{back:[fan([[166,110],[126,84,-.1],[158,70,.05],[128,34,-.12],[170,40,.05],[162,4,-.1],[196,26,.05],[212,-2,-.12],[222,30,.05],[264,14,-.14],[244,58,.05],[280,64,-.1],[236,112]])],top:'M162 166 C150 110 160 52 200 40 C242 50 252 110 238 166 L226 146 L216 176 L204 148 L192 180 L182 148 L172 172 Z',over:[],side:[],cut:1},
  bowl:{back:['M100 150 C84 190 88 232 100 252 L300 252 C312 232 316 190 300 150 Z'],top:CAP+'L286 190 L114 190 Z',over:['M200 60 C132 64 102 120 104 192 L118 184 L126 194 L140 183 L152 193 L166 182 L180 192 L194 182 L208 192 L222 182 L236 193 L250 183 L264 194 L276 184 L296 192 C298 120 268 64 200 60 Z'],side:['M106 130 C90 170 88 214 98 250 L122 244 C118 220 118 200 124 180 Z','M294 130 C310 170 312 214 302 250 L278 244 C282 220 282 200 276 180 Z'],lines:'M200 62 C176 96 168 130 166 172 M200 62 C224 96 232 130 234 172 M200 62 C146 84 128 130 128 176 M200 62 C254 84 272 130 272 176'},
  messy:{back:[fan([[104,262],[74,262,-.1],[94,228,.08],[56,214,-.12],[88,188,.06],[50,156,-.14],[92,140,.05],[62,92,-.14],[116,98,.05],[110,40,-.12],[156,64,.05],[170,16,-.12],[204,50,.05],[238,12,-.14],[246,58,.05],[296,42,-.18],[286,96,.05],[342,94,-.16],[308,140,.05],[350,158,-.14],[312,190,.05],[344,216,-.12],[306,228,.05],[326,262,-.1],[294,264]])],
    top:CAP+'L292 168 L272 190 L262 160 L246 196 L230 156 L212 200 L196 158 L176 202 L164 160 L146 196 L136 164 L120 192 L110 172 Z',over:['M214 62 C170 76 138 112 126 176 C124 192 126 204 132 214 C140 192 150 178 164 168 C164 184 168 198 178 212 C186 178 200 148 226 126 C228 150 236 176 252 200 C262 166 258 112 214 62 Z'],
    side:['M110 134 C92 176 90 226 102 274 C108 254 112 240 118 226 C122 240 126 248 134 256 C126 214 128 176 138 142 Z','M290 134 C308 176 310 226 298 274 C292 254 288 240 282 226 C278 240 274 248 266 256 C274 214 272 176 262 142 Z']},
  curls:{back:[cloud(200,150,128,124,17)+'Z'],top:cloud(200,146,106,96,11,150,390)+' L286 176 '+'A18 18 0 0 1 256 186 A18 18 0 0 1 226 178 A18 18 0 0 1 196 184 A18 18 0 0 1 166 178 A18 18 0 0 1 138 186 A16 16 0 0 1 112 190 Z',over:[],side:[],in:curl([[140,110,13],[180,82,13],[226,84,13],[264,112,13],[158,146,12],[204,128,13],[246,150,12],[122,152,10],[282,154,10]])},
  afro:{back:[cloud(200,142,166,158,26)+'Z'],top:cloud(200,142,110,96,13,152,388)+' L288 160 A20 20 0 0 1 250 158 A20 20 0 0 1 212 154 A20 20 0 0 1 174 154 A20 20 0 0 1 138 160 A18 18 0 0 1 108 178 Z',over:[],side:[],in:curl([[150,94,10],[196,76,10],[244,92,10],[170,124,9],[222,122,9],[272,128,9],[126,132,9]])},
  locs:{back:[[100,150,76,372],[124,150,104,396],[300,150,324,372],[276,150,296,396],[146,150,134,390],[254,150,266,390]].map(a=>loc(...a,13)),top:CAP+'C292 166 272 134 210 104 L196 90 L184 104 C130 132 108 166 100 206 Z',over:[loc(176,92,140,214,9),loc(194,86,172,196,8),loc(214,88,238,202,9),loc(236,98,264,222,9)],side:[loc(112,140,92,330,10),loc(130,124,112,300,9),loc(288,140,308,330,10),loc(270,124,288,300,9)]},
  braid:{back:[],top:PART,over:['M204 78 C240 92 276 124 288 196 C262 184 238 150 196 92 Z','M196 78 C160 92 124 124 112 196 C138 184 162 150 204 92 Z'],side:['M101 180 C96 214 100 244 110 262 C116 238 118 214 114 184 Z',plait(292,206,300,404,7,20)],lines:plin(292,206,300,404,7,20)},
  braids:{back:[],top:PART,over:['M204 78 C240 92 276 124 288 196 C262 184 238 150 196 92 Z','M196 78 C160 92 124 124 112 196 C138 184 162 150 204 92 Z'],side:[plait(296,200,314,396,7,18),plait(104,200,86,396,7,18)],lines:plin(296,200,314,396,7,18)+' '+plin(104,200,86,396,7,18)},
  twin:{back:[fan([[92,120],[40,110,-.16],[10,190,-.14],[4,300,-.08],[24,396,.06],[36,350,.05],[56,412,.06],[62,350,.05],[84,372,.05],[80,290,.08],[98,220,.06],[112,150,.1]]),fan([[308,120],[360,110,.16],[390,190,.14],[396,300,.08],[376,396,-.06],[364,350,-.05],[344,412,-.06],[338,350,-.05],[316,372,-.05],[320,290,-.08],[302,220,-.06],[288,150,-.1]])],top:CAP+'L286 190 L114 190 Z',over:[FR2()],side:['M108 140 C96 190 96 240 106 290 C112 262 116 230 124 190 Z','M292 140 C304 190 304 240 294 290 C288 262 284 230 276 190 Z'],knots:1},
  knot:{back:['M150 44 C132 2 162 -34 200 -34 C238 -34 268 2 250 44 C236 64 164 64 150 44 Z'],top:BACK,over:[],side:['M102 186 C97 216 102 244 112 268 C112 240 118 214 114 188 Z','M298 186 C303 216 298 244 288 268 C288 240 282 214 286 188 Z'],in:'M134 148 Q150 86 186 48 M168 126 Q176 84 194 48 M232 126 Q224 84 206 48 M266 148 Q250 86 214 48'},
  hime:{back:['M100 150 C86 230 88 340 84 446 L316 446 C312 340 314 230 300 150 Z'],top:CAP+'L286 190 L114 190 Z',over:[BLUNT],side:['M108 126 C88 180 84 250 88 318 L130 318 C124 268 120 226 126 190 Z','M292 126 C312 180 316 250 312 318 L270 318 C276 268 280 226 274 190 Z'],lines:'M152 112 Q146 152 148 190 M200 100 V192 M248 112 Q254 152 252 190 M106 220 V308 M294 220 V308'},
  half:{back:['M100 150 C82 230 88 330 78 424 C100 440 122 434 136 422 L264 422 C278 434 300 440 322 424 C312 330 318 230 300 150 Z','M156 46 C138 14 164 -18 200 -16 C236 -18 262 14 244 46 C228 62 172 62 156 46 Z'],top:BACK,over:['M204 82 C166 92 132 124 126 186 C122 220 126 240 134 256 C138 206 160 150 210 104 Z','M208 84 C236 96 256 118 264 156 C244 146 224 128 202 100 Z'],side:['M106 168 C92 220 92 290 104 344 C112 300 116 250 120 192 Z','M294 168 C308 220 308 290 296 344 C288 300 284 250 280 192 Z'],in:'M168 122 Q178 84 196 50 M232 126 Q224 84 204 50'},
  waves:{back:['M100 150 C64 190 96 220 74 258 C52 296 92 320 70 360 C56 396 84 416 74 442 C100 452 120 440 134 430 L266 430 C280 440 300 452 326 442 C316 416 344 396 330 360 C308 320 348 296 326 258 C304 220 336 190 300 150 Z'],top:PART,over:['M200 78 C160 88 126 124 116 176 C108 204 120 214 112 240 C138 222 128 196 146 172 C162 148 190 124 208 92 Z','M200 78 C240 88 274 124 284 176 C292 204 280 214 288 240 C262 222 272 196 254 172 C238 148 210 124 192 92 Z'],side:['M110 160 C86 200 112 230 92 266 C78 300 104 324 96 356 C122 330 106 300 120 270 C132 236 112 214 126 184 Z','M290 160 C314 200 288 230 308 266 C322 300 296 324 304 356 C278 330 294 300 280 270 C268 236 288 214 274 184 Z']}
});
function FR2(){return 'M112 128 C104 156 104 182 110 208 L128 198 L136 212 L154 200 L166 214 L184 202 L198 216 L212 202 L230 214 L242 200 L262 212 L270 198 L290 208 C296 182 296 156 288 128 Q200 84 112 128 Z';}
/* end of more hair */
let N=0;const uid=()=>'av'+(++N);
/* one filled shape with cel shading: the lower right edge stays in shadow */
function cel(d,c,o={}){const id=uid(),s=o.shade||dark(c,.28),dx=o.dx??-7,dy=o.dy??-9;return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${s}"/><g clip-path="url(#${id})"><path d="${d}" transform="translate(${dx} ${dy})" fill="${c}"/>${o.in||''}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="${o.w||3.6}" stroke-linejoin="round" stroke-linecap="round"/>`;}
const EYES={brown:'#5b3a26',black:'#2a2228',blue:'#3f86c6',green:'#3f9068',violet:'#7b5cb8',teal:'#3aa0a8',gold:'#c08a2a',grey:'#7d8794'};
const DR=14.6;
/* the eye powers, as the game draws them in its eye scenes: middle at 0,0, radius DR */
const art=()=>'';
function dojutsu(k,o,uid){const R=DR,g=uid(),disc=(a,b,c,line)=>`<radialGradient id="${g}"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient><circle r="${R}" fill="url(#${g})" stroke="${line}" stroke-width="2.2"/>`;
  const tom=(n,q,z)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n+(n===1?40:-90)}) translate(${q} 0)"><circle r="${z}" fill="#0d0204"/><path d="M${z} 0 Q${z*1.2} ${z*1.9} ${-z*.9} ${z*2.2} Q${z*.1} ${z*1.2} ${-z*.4} ${z*.5}Z" fill="#0d0204"/></g>`).join('');
  if(k==='sharingan')return disc('#ff4a35','#e21a1c','#a80812','#2a0307')+`<circle r="${R*.56}" fill="none" stroke="#5c060c" stroke-width="1.3"/><circle r="2.7" fill="#0d0204"/>`+tom(o.tomoe||3,R*.56,2.7);
  if(k.startsWith('ms:'))return `<clipPath id="${g}c"><circle r="${R}"/></clipPath>`+disc('#ff4a35','#e21a1c','#a80812','#2a0307')+`<image href="${art(k.slice(3))}" x="${-R*1.115}" y="${-R*1.115}" width="${R*2.23}" height="${R*2.23}" clip-path="url(#${g}c)"/><circle r="${R}" fill="none" stroke="${/\+ems/.test(k)?'#ffd48a':'#2a0307'}" stroke-width="2"/>`;
  if(k==='byakugan')return disc('#f7f4ff','#dcd3f3','#a99bd0','#8375ad')+`<circle r="6.4" fill="#cfc4ea" stroke="#b3a5d8" stroke-width="1.2"/>`;
  if(k==='rinnegan'||k==='rinne')return (k==='rinne'?disc('#ff4a35','#d8161a','#90060f','#2a0307'):disc('#d6c8f0','#a994d6','#7a64ad','#33264d'))+[11.4,8.3,5.2].map(q=>`<circle r="${q}" fill="none" stroke="${k==='rinne'?'#2a0307':'#3f3060'}" stroke-width="1.5"/>`).join('')+`<circle r="2" fill="#0d0610"/>`+(k==='rinne'?tom(3,5.2,1.7)+`<g transform="rotate(60)">${tom(3,11,1.8)}</g>`:'');
  if(k==='tenseigan')return disc('#d5f8ff','#5cc6ee','#3f86a6','#1d3f50')+Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M3 0 Q8 -3 13 0 Q8 3 3 0Z" fill="#dcfffa" opacity=".85" stroke="#4aa9cf" stroke-width=".6"/>`).join('')+`<circle r="3.2" fill="#eaffff"/>`;
  if(k==='ketsuryugan')return disc('#ff6a55','#c8101c','#5a0208','#2a0104')+`<circle r="${R*.64}" fill="none" stroke="#3a0004" stroke-width="1.4"/><ellipse rx="2.1" ry="7.6" fill="#120000"/>`;
  return '';}
const isDo=k=>/^(sharingan|ms:|byakugan|rinne|tenseigan|ketsuryugan)/.test(k||'');
function eye(o,side){ // drawn for the left side of the picture and mirrored
  const k=(side<0?o.eyeL:o.eyeR)||o.eye||'brown',W=isDo(k)&&!o.kid?1.2:1,K=W*(o.baby?1.32:o.kid?1.24:o.sex==='f'?1.14:o.man?.98:1.04),sy=K*(o.baby?1.3:o.kid?1.24:o.sex==='f'?1.12:o.man?.78:.92)*(isDo(k)?(o.kid?1:1.08):o.mood==='angry'?.86:o.old?.86:1),x=side<0?o.ex:400-o.ex,t=`translate(${x} ${o.ey}) scale(${side<0?K:-K} ${sy}) rotate(${o.mood==='angry'?6:o.mood==='sad'?-6:o.sex==='f'?2:1})`;
  const id=uid(),g=uid(),wh='M-23 5 C-17 -9 -8 -14 3 -13 C12 -12 19 -5 23 5 C18 12 8 15 -2 15 C-12 15 -19 11 -23 5Z';
  if(o.closed)return `<g transform="${t}"><path d="M-24 2 C-14 14 10 15 24 3" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/></g>`;
  const f=side<0?1:-1;let iris;
  const J=dojutsu(k,o,uid);
  if(J)iris=`<g transform="translate(0 1) scale(${side<0?1:-1} ${(K/sy).toFixed(3)})">${J}</g>`;
  else{const c=EYES[k]||k;iris=`<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="${dark(c,.55)}"/><stop offset="1" stop-color="${light(c,.18)}"/></linearGradient><ellipse cx="0" cy="1" rx="11" ry="13.6" fill="url(#${g})" stroke="${dark(c,.7)}" stroke-width="1.8"/><ellipse cx="0" cy="0" rx="4.6" ry="6" fill="#120c12"/>`;}
  const hi=J?(k==='byakugan'?'':`<ellipse cx="${-5*f}" cy="-8" rx="2.6" ry="2.2" fill="#fff" opacity=".9"/>`):`<ellipse cx="${-4*f}" cy="-5" rx="3.6" ry="4" fill="#fff"/><circle cx="${4.5*f}" cy="7" r="1.7" fill="#fff" opacity=".85"/>`;
  const lash=o.sex==='f'?'M-28 1 C-24 -13 -10 -22 5 -19 C15 -17 22 -8 24 5 C17 -6 10 -11 2 -12 C-8 -13 -16 -6 -22 5 L-31 6 Z':'M-27 3 C-21 -12 -8 -19 5 -17 C15 -15 21 -7 24 5 C17 -6 10 -10 2 -11 C-8 -12 -16 -5 -22 6 Z';
  return `<g transform="${t}"><clipPath id="${id}"><path d="${wh}"/></clipPath><path d="${wh}" fill="#fffdfb"/><g clip-path="url(#${id})">${iris}<path d="M-26 -16 H26 V-4 Q2 -12 -26 0Z" fill="#3a2038" opacity=".28"/>${hi}</g><path d="${lash}" fill="${INK}"/><path d="M-17 12.5 Q-4 18 13 12" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>${o.kid?'':`<path d="M-20 -17 Q-4 -27 16 -20" fill="none" stroke="${o.sk[1]}" stroke-width="2" stroke-linecap="round"/>`}</g>`;
}
function face(o){
  if(o.baby)return 'M90 222 C86 156 140 130 200 130 C260 130 314 156 310 222 C326 246 322 288 292 308 C266 326 232 331 200 331 C168 331 134 326 108 308 C78 288 74 246 90 222Z';
  if(o.kid)return 'M98 206 C94 126 146 90 200 90 C254 90 306 126 302 206 C308 236 306 264 290 284 C270 308 236 320 212 322 Q200 323 188 322 C164 320 130 308 110 284 C94 264 92 236 98 206Z';
 const c=o.baby?[318,110,40]:o.kid?[316,104,26]:o.sex==='f'?[326,107,12]:[334,106,16],[ch,l,w]=c,r=400-l;
  const j=o.wide?10:0;if(o.baby||o.kid)return `M${l} 196 C${l-2} 118 150 82 200 82 C250 82 ${r+2} 118 ${r} 196 C${r+4} 232 ${r+1} 258 ${r-14} 278 C${r-34} 304 ${200+w+16} ${ch-2} ${200+w-8} ${ch} Q200 ${ch+3} ${200-w+8} ${ch} C${200-w-16} ${ch-2} ${l+34} 304 ${l+14} 278 C${l-1} 258 ${l-4} 232 ${l} 196Z`;
  if(o.man)return 'M103 190 C101 118 150 82 200 82 C250 82 299 118 297 190 C299 222 297 248 291 270 C286 292 272 304 256 316 C244 327 232 337 221 339 Q200 344 179 339 C168 337 156 327 144 316 C128 304 114 292 109 270 C103 248 101 222 103 190Z';
  if(o.wide)return `M102 190 C100 118 150 80 200 80 C250 80 300 118 298 190 C304 226 302 262 290 286 C272 318 236 336 218 338 Q200 341 182 338 C164 336 128 318 110 286 C98 262 96 226 102 190Z`;
  return `M${l} 190 C${l-2} 118 150 82 200 82 C250 82 ${r+2} 118 ${r} 190 C${r+1} 220 ${r-3} 246 ${r-11} 266 C${r-21} 290 ${200+w+28} ${ch-12} ${200+w} ${ch-2} Q200 ${ch+3} ${200-w} ${ch-2} C${200-w-28} ${ch-12} ${l+21} 290 ${l+11} 266 C${l+3} 246 ${l-1} 220 ${l} 190Z`;}
function body(o){const V=o.V,k=o.baby?.62:o.kid?.78:o.sex==='f'?.88:1,X=x=>(200+(x-200)*k).toFixed(1),c=o.shirt||'#2f3c60';let s='',f='';
  const sh=`M${X(10)} 500 C${X(16)} 424 ${X(70)} 398 ${X(144)} 376 L${X(256)} 376 C${X(330)} 398 ${X(384)} 424 ${X(390)} 500Z`;
  const collar=(a,b,inn)=>{f+=cel(`M${X(118)} 318 C${X(98)} 344 ${X(88)} 380 ${X(96)} 414 C${X(130)} 440 ${X(170)} 462 200 470 C${X(230)} 462 ${X(270)} 440 ${X(304)} 414 C${X(312)} 380 ${X(302)} 344 ${X(282)} 318 C${X(272)} 356 ${X(240)} 384 200 392 C${X(160)} 384 ${X(128)} 356 ${X(118)} 318Z`,a);s+=`<path d="M${X(118)} 318 Q200 350 ${X(282)} 318 L${X(280)} 400 H${X(120)}Z" fill="${b}" stroke="${INK}" stroke-width="3"/>`;};
  const O=o.outfit;
  if(O==='bib'){s+=cel(`M${X(20)} 500 C${X(30)} 420 ${X(90)} 372 ${X(150)} 352 H${X(250)} C${X(310)} 372 ${X(370)} 420 ${X(380)} 500Z`,light(c,.5));f+=cel('M142 336 C136 384 150 424 200 428 C250 424 264 384 258 336 C240 352 160 352 142 336Z','#fdf8ee',{shade:'#d9cfd0',in:`<path d="M150 344 C146 384 158 416 200 420 C242 416 254 384 250 344" fill="none" stroke="${c}" stroke-width="4"/>`});}
  else if(O==='uchiha'){s+=cel(sh,c);collar(c,dark(c,.45));}
  else if(O==='cloak'){s+=cel(sh,'#1d1a22',{shade:'#0f0c13',in:[[86,452,1],[318,440,.9]].map(([x,y,z])=>`<path transform="translate(${x} ${y}) scale(${z})" d="M-34 14 C-48 -2 -30 -18 -17 -10 C-12 -28 12 -28 16 -10 C32 -16 44 0 30 13 C20 20 14 10 4 16 C-6 22 -14 10 -34 14Z" fill="#c0262f" stroke="#fff" stroke-width="3.4"/>`).join('')});collar('#1d1a22','#8d1c26');}
  else if(O==='vest'){const g=o.vest||V.vest;s+=cel(sh,c);
    s+=`<path d="M${X(152)} 340 Q200 372 ${X(248)} 340 L${X(256)} 392 Q200 412 ${X(144)} 392Z" fill="${c}" stroke="${INK}" stroke-width="3.4"/>`;
    s+=cel(`M${X(66)} 500 C${X(66)} 450 ${X(78)} 414 ${X(98)} 394 C${X(120)} 384 ${X(136)} 376 ${X(146)} 366 L200 424 L${X(254)} 366 C${X(264)} 376 ${X(280)} 384 ${X(302)} 394 C${X(322)} 414 ${X(334)} 450 ${X(334)} 500Z`,g,{in:`<path d="M200 424 V500" stroke="${INK}" stroke-width="3.4"/><path d="M${X(88)} 462 h${66*k} v50 h-${66*k}z M${X(312)} 462 h-${66*k} v50 h${66*k}z" fill="${light(g,.1)}" stroke="${INK}" stroke-width="3"/>`});
    f+=cel(`M${X(140)} 326 C${X(122)} 340 ${X(112)} 372 ${X(118)} 396 C${X(140)} 418 ${X(170)} 432 200 440 L200 402 C${X(176)} 394 ${X(152)} 368 ${X(140)} 326Z`,g)+cel(`M${X(260)} 326 C${X(278)} 340 ${X(288)} 372 ${X(282)} 396 C${X(260)} 418 ${X(230)} 432 200 440 L200 402 C${X(224)} 394 ${X(248)} 368 ${X(260)} 326Z`,g);}
  else if(O==='kage'){s+=cel(sh,'#f4f1ec',{shade:'#c9c3cf'});s+=`<path d="M${X(150)} 366 L200 486 L${X(250)} 366 Q200 392 ${X(150)} 366Z" fill="${V.kage}" stroke="${INK}" stroke-width="3.4"/>`;
    f+=cel(`M${X(146)} 348 C${X(128)} 362 ${X(118)} 380 ${X(116)} 396 L${X(178)} 500 L${X(204)} 500 Z`,'#fbf9f5',{shade:'#cfc9d5'})+cel(`M${X(254)} 348 C${X(272)} 362 ${X(282)} 380 ${X(284)} 396 L${X(222)} 500 L${X(188)} 500 Z`,'#fbf9f5',{shade:'#cfc9d5'});}
  else if(O==='robe'){s+=cel(sh,c);s+=`<path d="M${X(150)} 368 L200 452 L${X(250)} 368 Q200 392 ${X(150)} 368Z" fill="#3a3540" stroke="${INK}" stroke-width="3.2"/>`;
    f+=cel(`M${X(256)} 354 C${X(272)} 366 ${X(280)} 380 ${X(282)} 394 L${X(176)} 500 H${X(130)} Z`,light(c,.12))+cel(`M${X(144)} 354 C${X(128)} 366 ${X(120)} 380 ${X(118)} 394 L${X(224)} 500 H${X(270)} Z`,light(c,.12));}
  else if(O==='fur'){s+=cel(sh,c);const p=[[112,372]];for(let i=0;i<=12;i++){const a=Math.PI*(1-i/12),R=i%2?104:86;p.push([+X(200+R*Math.cos(a)*1.02),368+R*Math.sin(a)*.86,.1]);}p.push([+X(258),356],[200,408,.2],[+X(142),356,.2]);f+=cel(strand(p),'#cdbfae');}
  else if(O==='hood'){s+=cel(sh,'#8f9d86');f+=cel(`M${X(108)} 300 C${X(84)} 330 ${X(70)} 380 ${X(84)} 420 C${X(130)} 452 ${X(270)} 452 ${X(316)} 420 C${X(330)} 380 ${X(316)} 330 ${X(292)} 300 C${X(284)} 318 ${X(262)} 324 ${X(244)} 316 Q200 300 ${X(156)} 316 C${X(138)} 324 ${X(116)} 318 ${X(108)} 300Z`,'#8f9d86',{in:`<path d="M200 300 V460" stroke="${INK}" stroke-width="2.6" opacity=".6"/>`});}
  else if(O==='armour'){s+=cel(sh,'#33303a');s+=`<path d="M${X(150)} 362 Q200 392 ${X(250)} 362 L${X(240)} 410 H${X(160)}Z" fill="#33303a" stroke="${INK}" stroke-width="3"/>`;s+=cel(`M${X(84)} 500 L${X(100)} 412 Q200 440 ${X(300)} 412 L${X(316)} 500Z`,c,{in:`<path d="M${X(80)} 452 H${X(320)} M${X(80)} 480 H${X(320)}" stroke="${dark(c,.5)}" stroke-width="4"/>`});for(const m of [1,-1]){const x=v=>X(200+m*(v-200));s+=cel(`M${x(16)} 500 C${x(6)} 440 ${x(40)} 396 ${x(104)} 388 C${x(116)} 420 ${x(108)} 460 ${x(98)} 500Z`,c,{in:`<path d="M${x(10)} 440 Q${x(60)} 420 ${x(114)} 428 M${x(6)} 472 Q${x(60)} 454 ${x(114)} 462" fill="none" stroke="${dark(c,.5)}" stroke-width="4"/>`});}}
  else{s+=cel(sh,c);s+=`<path d="M${X(146)} 362 Q200 430 ${X(254)} 362 L${X(262)} 380 Q200 452 ${X(138)} 380Z" fill="${light(c,.22)}" stroke="${INK}" stroke-width="3.2"/>`;}
  return [s,f];
}
const FRINGE='M112 176 C116 116 158 88 200 86 C242 88 284 116 288 176 L276 190 L264 172 L252 194 L238 174 L224 196 L209 175 L195 196 L180 174 L165 194 L150 172 L137 191 L125 174Z'; // girls and women with long hair
function draw(p){
  const o=Object.assign({sex:'m',age:20,skin:0,hair:'#2a2430',style:'spiky',village:'none',mood:'calm',outfit:'shirt',eye:'brown'},p);
  o.V=VIL[o.village];o.sk=o.skinTone||SKIN[o.skin];o.baby=o.age<3;o.kid=o.age<12;o.old=o.age>=60;o.man=o.sex!=='f'&&o.age>=16&&!o.wide;o.ey=o.baby?256:o.kid?246:234;o.ex=o.baby?145:o.kid?150:157;if(o.baby)o.outfit='bib';
  const hc=o.age>=68?'#e4e2e8':o.old?'#aaa6b0':o.hair,h=o.style==='long'&&o.sex==='f'&&!o.baby?{...H.long,over:[FRINGE]}:H[o.baby?'baby':o.style],F=face(o),ch=o.baby?331:o.kid?322:o.sex==='f'?326:o.man?338:334,[sk,ss]=o.sk,fid=uid(),bg=uid(),hat=o.hat,band=o.band&&!hat;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.view||'0 0 400 480'}" preserveAspectRatio="xMidYMid slice"${o.cls?` class="${o.cls}"`:''}${o.alt!=null?` role="img" aria-label="${o.alt}"`:' aria-hidden="true"'}><defs><radialGradient id="${bg}" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="${(o.bg||o.V.bg)[0]}"/><stop offset="1" stop-color="${(o.bg||o.V.bg)[1]}"/></radialGradient><clipPath id="${fid}"><path d="${F}"/></clipPath></defs><rect width="400" height="480" fill="url(#${bg})"/>`;
  const hs=dark(hc,o.age>=60?.2:.38),h2=!o.baby&&!o.old&&o.dye&&o.hair2?o.hair2:0,dye=!h2?'':o.dye==='streak'?`<path d="M128 -40 C150 40 138 100 116 160 C100 230 96 320 84 480 L128 480 C130 330 134 240 150 176 C168 110 178 50 172 -40Z" fill="${h2}"/>`:`<path d="${/^(spiky|duck|wild|mohawk|messy|tail|knot)$/.test(o.style)?'M-20 -60 H420 V300 L352 250 L330 200 L340 130 L300 90 L290 52 L250 56 L236 30 L204 40 L180 24 L160 48 L120 50 L110 90 L62 128 L72 200 L48 250 L-20 300Z':/^(long|half|waves|hime|locs|braid|braids|twin|side)$/.test(o.style)?'M-20 300 L60 322 L90 296 L120 326 L150 300 L250 300 L280 326 L310 296 L340 322 L420 300 V520 H-20Z':'M-20 176 L110 190 L140 168 L170 190 L200 168 L230 190 L260 168 L290 190 L420 176 V520 H-20Z'}" fill="${h2}"/>`,hair=(d,x)=>cel(d,hc,Object.assign({shade:hs,dx:-8,dy:-11},x,{in:dye+(x&&x.in||'')})),low=o.baby?14:o.style==='bob'?(band?14:6):band?14:20,ky=o.baby?'translate(-22 40) scale(1.11 1.05)':o.kid?`translate(-10 ${low+4}) scale(1.05 1.02)`:`translate(0 ${low})`; // the hairline sits low: about a third of the face above the eyes
  
  if(hat)s+=cel('M66 150 C48 260 46 360 30 500 H370 C354 360 352 260 334 150Z','#f1eef0',{shade:'#c6c0cc'});
  if(!hat||o.style==='long')s+=`<g transform="${ky}">${h.back.map(d=>cel(d,dark(hc,.16),{shade:dark(hc,.42),dx:-8,dy:-12,in:dye})).join('')}</g>`;
  const [b1,b2]=body(o),nw=o.baby?24:o.kid?29:o.sex==='f'?30:o.man?50:41;
  // neck
  s+=`<path d="M${200-nw} 290 V368 Q${200-nw-4} 384 ${200-nw-26} 390 L200 440 L${200+nw+26} 390 Q${200+nw+4} 384 ${200+nw} 368 V290Z" fill="${sk}" stroke="${INK}" stroke-width="3.4"/><path d="M${200-nw+2} 300 H${200+nw-2} V${ch+22} Q200 ${ch+48} ${200-nw+2} ${ch+14}Z" fill="${ss}"/>`;
  s+=b1;
  // ears
  for(const m of [1,-1]){const x=v=>200+m*(v-200)*(o.baby?1.17:o.kid?1.06:1),e=o.ey-4;s+=`<path d="M${x(112)} ${e-14} C${x(94)} ${e-26} ${x(82)} ${e-8} ${x(88)} ${e+14} C${x(92)} ${e+34} ${x(104)} ${e+42} ${x(114)} ${e+34}Z" fill="${m>0?sk:ss}" stroke="${INK}" stroke-width="3.4"/><path d="M${x(108)} ${e-4} C${x(98)} ${e-10} ${x(92)} ${e+2} ${x(97)} ${e+14} Q${x(102)} ${e+20} ${x(106)} ${e+16}" fill="none" stroke="${m>0?ss:dark(ss,.2)}" stroke-width="3" stroke-linecap="round"/>`;}
  // face
  const front=[h.top,...(h.over||[]),...h.side];
  let inn=`<path d="M304 170 C286 236 270 288 200 ${ch+6} L320 ${ch+10}Z" fill="${ss}" opacity=".75"/>`;
  if(!o.baby)inn+=`<g transform="translate(6 ${15+(hat?0:low)})" fill="${ss}">${(hat?['M20 150 Q200 236 380 150 V60 H20Z']:band?[h.top,...h.side]:front).map(d=>`<path d="${d}"/>`).join('')}${band?'<path d="M100 154 Q200 130 300 154 V194 Q200 170 100 194Z"/>':''}</g>`;
  if(o.stubble&&o.man&&!o.beard)inn+=`<path d="M96 280 Q146 300 168 306 Q200 296 232 306 Q254 300 304 280 L300 350 H100Z M178 312 Q200 304 222 312 Q218 326 200 326 Q182 326 178 312Z" fill-rule="evenodd" fill="${dark(ss,.35)}" opacity=".3"/>`;
  if(o.beard)inn+=cel('M108 262 C124 290 150 292 168 288 Q200 272 232 288 C250 292 276 290 292 262 L300 350 H100Z',hc,{shade:hs,w:2.6})+`<path d="M170 296 Q200 284 230 296 Q226 318 200 318 Q174 318 170 296Z" fill="${sk}"/>`;
  s+=`<path d="${F}" fill="${sk}"/><g clip-path="url(#${fid})">${inn}</g><path d="${F}" fill="none" stroke="${INK}" stroke-width="4"/>`;
  if(o.beard)s+=cel(`M176 ${ch-8} L184 ${ch+34} L200 ${ch+18} L212 ${ch+40} L224 ${ch-8} Q200 ${ch+4} 176 ${ch-8}Z`,hc,{shade:hs});
  const e=o.ey;
  if(o.kid||o.blush)s+=(o.baby?[118,282]:[128,272]).map(x=>`<g stroke="#e8736c" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M${x-10} ${e+34} l5 -9 M${x-1} ${e+34} l5 -9 M${x+8} ${e+34} l5 -9"/></g>`).join('');
  if(o.old)s+=`<g fill="none" stroke="${dark(ss,.25)}" stroke-width="2.8" stroke-linecap="round"><path d="M140 ${e+24} Q156 ${e+32} 174 ${e+22} M260 ${e+24} Q244 ${e+32} 226 ${e+22} M166 ${e+42} Q152 ${e+58} 158 ${e+76} M234 ${e+42} Q248 ${e+58} 242 ${e+76}"/></g>`;
  if(o.lines)s+=`<g fill="none" stroke="${dark(ss,.35)}" stroke-width="3" stroke-linecap="round"><path d="M178 ${e+14} Q166 ${e+30} 148 ${e+42} M222 ${e+14} Q234 ${e+30} 252 ${e+42}"/></g>`;
  if(o.marks==='fangs')s+=`<path d="M132 ${e+22} L164 ${e+26} L152 ${e+78} Q136 ${e+56} 132 ${e+22}Z M268 ${e+22} L236 ${e+26} L248 ${e+78} Q264 ${e+56} 268 ${e+22}Z" fill="#c22f3c"/>`;
  if(o.marks==='gills')s+=`<path d="M112 ${e+22} q14 -2 22 6 M113 ${e+33} q14 -2 21 6 M118 ${e+44} q11 -1 18 6 M288 ${e+22} q-14 -2 -22 6 M287 ${e+33} q-14 -2 -21 6 M282 ${e+44} q-11 -1 -18 6" fill="none" stroke="${dark(ss,.4)}" stroke-width="3.4" stroke-linecap="round"/>`;
  if(o.marks==='dots')s+=`<g fill="#c22f3c"><circle cx="190" cy="${e-44}" r="4.6"/><circle cx="210" cy="${e-44}" r="4.6"/></g>`;
  if(o.marks==='swirl')s+=[1,-1].map(m=>`<path transform="translate(${200-m*50} ${e+46}) scale(${m*.9} .9)" d="M15 1 C15 -10 6 -16 -3 -14 C-14 -12 -17 2 -9 9 C-2 14 8 10 7 2 C6 -5 -3 -6 -5 0" fill="none" stroke="#cf3f3a" stroke-width="5" stroke-linecap="round"/>`).join('');
  if(o.marks==='whisk')s+=`<path d="M114 ${e+22} L146 ${e+28} M113 ${e+38} L145 ${e+40} M120 ${e+54} L147 ${e+51} M286 ${e+22} L254 ${e+28} M287 ${e+38} L255 ${e+40} M280 ${e+54} L253 ${e+51}" stroke="${dark(ss,.55)}" stroke-width="3.4" stroke-linecap="round"/>`;
  if(o.glasses)s+=`<path d="M104 ${e-6} L126 ${e-2} M296 ${e-6} L274 ${e-2} M184 ${e} Q200 ${e-8} 216 ${e}" fill="none" stroke="${INK}" stroke-width="6"/>`+[156,244].map(x=>`<circle cx="${x}" cy="${e+2}" r="29" fill="#16131b" stroke="#4a4652" stroke-width="5"/><path d="M${x-18} ${e-6} Q${x-10} ${e-20} ${x+6} ${e-18}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`).join('');
  else s+=eye(o,-1)+eye(o,1);
  if(o.veins)s+=`<g fill="none" stroke="${dark(ss,.25)}" stroke-width="3.2" stroke-linecap="round"><path d="M126 ${e-2} Q116 ${e-6} 112 ${e-18} M124 ${e+8} Q114 ${e+8} 110 ${e+2} M127 ${e+16} Q118 ${e+22} 114 ${e+34} M274 ${e-2} Q284 ${e-6} 288 ${e-18} M276 ${e+8} Q286 ${e+8} 290 ${e+2} M273 ${e+16} Q282 ${e+22} 286 ${e+34}"/></g>`;
  // hollows under the cheekbones and a crease under the eyes: a grown man's face
  if(o.man)s+=`<path d="M118 282 L143 303 M282 282 L257 303" fill="none" stroke="${ss}" stroke-width="5" stroke-linecap="round"/>${o.old||o.lines?'':`<path d="M143 ${e+25} Q156 ${e+30} 170 ${e+24} M257 ${e+25} Q244 ${e+30} 230 ${e+24}" fill="none" stroke="${ss}" stroke-width="3.2" stroke-linecap="round"/>`}`;
  // brows, nose, mouth
  const bt=o.mood==='angry'?[14,8]:o.mood==='sad'?[-13,-2]:o.sex==='f'?[-2,0]:[4,1],th=o.sex==='f'||o.kid?.72:o.man?1.55:1;
  if(!o.baby)s+=[1,-1].map(m=>`<path transform="translate(${200-m*(200-o.ex)} ${e-(o.kid?36:o.man?26:31)+bt[1]}) scale(${m} 1) rotate(${bt[0]})" d="M-28 ${3*th} C-14 ${-9*th-2} 6 ${-8*th-1} 27 ${1} C8 ${-1} -12 ${1.5*th} -28 ${3*th}Z" fill="${dark(hc,o.old?.12:.45)}" stroke="${dark(hc,o.old?.12:.45)}" stroke-width="${2.2*th}" stroke-linejoin="round"/>`).join('');
  const ny=o.baby?280:o.kid?276:278,my=o.baby?294:o.kid?294:o.sex==='f'?297:300;
  s+=o.kid?`<path d="M197 ${ny-2} q5 3 1 6" fill="none" stroke="${dark(ss,.4)}" stroke-width="3" stroke-linecap="round"/>`:`<path d="M203 ${ny-20} L194 ${ny-1} L202 ${ny+2}" fill="none" stroke="${dark(ss,.5)}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M203 ${ny-22} L194 ${ny-1} L204 ${ny+2}Z" fill="${ss}" opacity=".7"/>`;
  const mc='#5c2028';
  if(o.mood==='happy')s+=`<path d="M172 ${my-5} Q200 ${my+3} 228 ${my-5} Q224 ${my+19} 200 ${my+20} Q176 ${my+19} 172 ${my-5}Z" fill="#7a2230" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><path d="M175 ${my-3} Q200 ${my+4} 225 ${my-3} L223 ${my+4} Q200 ${my+10} 177 ${my+4}Z" fill="#fff"/><path d="M184 ${my+16} Q200 ${my+7} 216 ${my+16} Q200 ${my+21} 184 ${my+16}Z" fill="#d9656c"/>${o.fang?`<path d="M181 ${my} l5 11 l5 -9Z M219 ${my} l-5 11 l-5 -9Z" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`:''}`;
  else if(o.mood==='grin')s+=`<path d="M177 ${my} Q206 ${my+12} 226 ${my-5}" fill="none" stroke="${mc}" stroke-width="4" stroke-linecap="round"/><path d="M229 ${my-10} q5 5 1 9" fill="none" stroke="${dark(ss,.4)}" stroke-width="2.6" stroke-linecap="round"/>`;
  else if(o.baby)s+=`<path d="M186 ${my} Q200 ${my+4} 214 ${my} Q210 ${my+13} 200 ${my+13} Q190 ${my+13} 186 ${my}Z" fill="#7a2230" stroke="${INK}" stroke-width="3"/>`;
  else{const q=o.mood==='sad'?[7,-6]:o.mood==='angry'?[4,-3]:[0,5];s+=`<path d="M${o.sex==='f'?184:179} ${my+q[0]} Q200 ${my+q[1]} ${o.sex==='f'?216:221} ${my+q[0]}" fill="none" stroke="${mc}" stroke-width="3.8" stroke-linecap="round"/>${o.kid?'':`<path d="M192 ${my+14} Q200 ${my+17} 208 ${my+14}" fill="none" stroke="${ss}" stroke-width="3.4" stroke-linecap="round"/>`}`;}
  if(o.mood==='sad')s+=`<path d="M252 ${e+22} C244 ${e+38} 246 ${e+48} 254 ${e+48} C262 ${e+48} 262 ${e+38} 252 ${e+22}Z" fill="#bfe6fa" stroke="#6aa7c8" stroke-width="2"/>`;
  const sc=(d,w=5)=>`<path d="${d}" fill="none" stroke="${mix(ss,'#8c2a2a',.55)}" stroke-width="${w}" stroke-linecap="round"/>`;
  if(o.scar==='eye')s+=sc(`M250 ${e-46} L238 ${e+44}`);if(o.scar==='cheek')s+=sc(`M128 ${e+36} L160 ${e+52}`)+sc(`M138 ${e+52} L148 ${e+36}`,3.6);if(o.scar==='nose')s+=sc(`M152 ${e+24} Q200 ${e+12} 248 ${e+24}`);
  if(o.patch)s+=`<path d="M104 ${e-60} L296 ${e+8}" stroke="${INK}" stroke-width="8"/>`+cel(`M210 ${e-22} Q246 ${e-34} 278 ${e-18} Q282 ${e+22} 246 ${e+32} Q212 ${e+24} 210 ${e-22}Z`,'#2a2530');
  if(o.mask){const m=`M106 ${e+20} Q150 ${e+30} 200 ${e+18} Q250 ${e+30} 294 ${e+20} C294 ${e+40} 288 ${e+52} 280 ${e+62} C262 300 236 326 216 ${ch+3} Q200 ${ch+7} 184 ${ch+3} C164 326 138 300 120 ${e+62} C112 ${e+52} 106 ${e+40} 106 ${e+20}Z`;s+=`<path d="M${200-nw-2} 318 H${200+nw+2} V392 Q200 420 ${200-nw-2} 392Z" fill="#252c44" stroke="${INK}" stroke-width="3"/>`+cel(m,'#35405f',{in:`<path d="M200 ${e+20} L193 ${e+46} L204 ${e+50}" fill="none" stroke="#222a42" stroke-width="3"/><path d="M150 ${e+58} Q176 ${e+72} 200 ${e+70}" fill="none" stroke="#222a42" stroke-width="3"/>`});}
  s+=b2;
  // hair in front, headband, hat
  const ln=d=>d?`<path d="${d}" fill="none" stroke="${dark(hc,.5)}" stroke-width="3" stroke-linecap="round" opacity=".75"/>`:'';
  const gl=o.baby||o.kid&&!h.top?'':`<path d="M118 120 C146 88 254 88 282 120 L272 116 L268 128 L256 110 L250 122 L236 104 L228 116 L212 101 L202 114 L190 101 L178 116 L166 104 L156 122 L146 110 L136 128 L130 116 Z" fill="${light(hc,o.old?.55:.26)}" opacity=".55"/>`;
  s+=`<g transform="${ky}">`;
  if(h.flat)s+=`<path d="${H.buzz.top}" fill="${mix(hc,sk,.3)}" stroke="${mix(hc,sk,.15)}" stroke-width="3"/><path d="M100 200 C84 104 132 46 200 46 C268 46 316 104 300 200" fill="none" stroke="${INK}" stroke-width="4"/><path d="M120 110 C146 70 254 70 280 110 L274 124 C250 92 150 92 126 124Z" fill="${light(mix(hc,sk,.3),.2)}" opacity=".5"/>`;
  if(h.cut&&!hat)s+=`<path d="${H.buzz.top}" fill="${mix(hc,sk,.45)}" stroke="${INK}" stroke-width="3"/>`;
  if(!hat&&!h.flat)s+=hair(h.top,{in:gl+ln(h.in)});
  if(band)s+=cel('M99 150 Q200 122 301 150 L302 194 Q200 168 98 194Z',o.V.cloth)+cel('M136 141 Q200 129 264 141 Q269 142 269 147 L269 178 Q268 182 263 181 Q200 169 137 181 Q132 182 131 178 L131 147 Q131 142 136 141Z','#d3d8e0',{shade:'#8f97a6',dx:-3,dy:-6})+`<g fill="${INK}">${[[140,151],[140,171],[260,151],[260,171]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><g transform="translate(200 155)" fill="none" stroke="#2c313d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${SIGN[o.village]}</g>${o.rogue?`<path d="M124 170 L276 148" stroke="${INK}" stroke-width="6.5"/><path d="M124 167 L276 145" stroke="#f4f6fa" stroke-width="1.8"/>`:''}`;
  if(!hat&&!band)s+=(h.over||[]).map(d=>hair(d)).join('');
  if(!hat||!o.baby)s+=h.side.map(d=>hair(d)).join('')+(hat||band&&o.style==='bob'?'':ln(h.lines));
  s+='</g>';
  if(hat){const id=uid();s+='';const cone='M200 -26 C230 6 330 92 396 150 C330 180 262 196 200 196 C138 196 70 180 4 150 C70 92 170 6 200 -26Z';
    s+=cel('M92 170 C84 250 88 330 70 420 C84 432 100 430 110 420 C122 330 116 250 122 184Z','#f7f5f6',{shade:'#cbc5d1'})+cel('M308 170 C316 250 312 330 330 420 C316 432 300 430 290 420 C278 330 284 250 278 184Z','#e9e5ea',{shade:'#beb7c6'});
    s+=`<g transform="translate(14 26) scale(.93 .885)"><clipPath id="${id}"><path d="${cone}"/></clipPath><path d="${cone}" fill="${o.V.kage}"/><g clip-path="url(#${id})"><path d="M200 -26 C260 40 330 110 396 150 L300 210 L250 200 C250 120 230 40 200 -26Z" fill="${dark(o.V.kage,.3)}"/><path d="M200 -40 C176 40 146 120 124 200 H276 C254 120 224 40 200 -40Z" fill="#fbf8f4"/><path d="M200 -40 C224 40 254 120 276 200 H240 C236 120 220 40 200 -40Z" fill="#d6cfd9"/><path d="M0 150 C70 180 138 196 200 196 C262 196 330 180 400 150 V138 C330 168 262 183 200 183 C138 183 70 168 0 138Z" fill="${dark(o.V.kage,.5)}" opacity=".55"/></g><path d="M200 -30 C176 40 146 120 126 192 M200 -30 C224 40 254 120 274 192" fill="none" stroke="${INK}" stroke-width="3"/><path d="${cone}" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/><text x="200" y="154" font-size="78" font-weight="900" text-anchor="middle" fill="${o.V.kage}" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK JP','Noto Serif JP','Noto Sans CJK JP','IPAexMincho',serif">${o.V.kanji}</text></g>`;}
  return s+'</svg>';
}
var clanVistaSerial=0;
function clanVista(){
  var ink=0,violet=0,id='bd-vista-'+(++clanVistaSerial),dark='#14050a',haze='#d98b84',bloom='#8d1a2a',top='#3d0a15',light='#ffdcc0',seed=374;
  function roll(n){seed=(seed*16807)%2147483647;return Math.floor(n*seed/2147483647);}
  var s='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="display:block;width:100%;height:auto;pointer-events:none" viewBox="0 0 400 115"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".76" stop-color="'+haze+'"/><stop offset="1" stop-color="'+(ink?haze:dark)+'"/></linearGradient></defs><rect width="400" height="115" fill="url(#'+id+')"/>';
  function path(d,c,o){s+='<path d="'+d+'" fill="'+(c||dark)+'" opacity="'+(o||1)+'"/>';}
  function dot(x,y,r,c,o){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';}
  if(!ink)for(var j=0;j<68;j++)dot(roll(400),roll(52),roll(3)*.25+.2,haze,'.72');
  for(var r=26;r>=14;r-=4)dot(266,25,r,ink?light:'#ff6a5e',r===14?'.95':'.1');
  for(var i=0;i<16;i++)path('M'+roll(380)+' '+(25+roll(48))+'q35 -4 80 0q-50 -1 -80 1',haze,'.32');
  function ridge(a,o){
    var d='M0 92';
    for(var x=0;x<400;x+=2){
      var k=Math.floor(x/20),t=(x%20)/20;
      d+='L'+x+' '+Math.round(a[k]*(1-t)+a[k+1]*t+roll(4)+2*Math.sin(x/6));
    }
    path(d+'V92Z',dark,o);
  }
  ridge([45,43,35,49,32,14,24,44,28,45,46,37,48,54,39,43,26,43,31,34,40],.24);
  path('M82 34L100 14L121 27L105 22L112 32L98 21L92 30L96 21Z',haze,.8);
  ridge([39,56,60,54,52,43,56,61,72,62,54,63,59,68,59,46,60,54,59,55,47],.38);
  ridge([61,59,65,58,66,74,79,71,75,77,83,78,72,70,72,60,67,61,53,61,65],.55);
  var ripples='';
  for(i=0;i<73;i++)ripples+='M'+(75+roll(238))+' '+(92+roll(22))+'l'+(3+roll(31))+' -.7l-6 1Z';
  path(ripples,ink?dark:haze,.46);
  path('M236 94h60l-43 1h22l-5 1h-17l19 2l-11 1h18l-16 2h10l-13 3',light,.6);
  path('M400 64L378 62L356 65L329 62L324 67L310 67L306 73L290 76L288 82L254 90L276 92L242 97L400 101Z');
  function tower(x,y,w,n){
    s+='<g transform="translate('+x+' '+y+') scale('+w+')">';
    for(var f=0;f<n;f++){
      s+='<g transform="translate(0 '+(-10*f)+') scale('+(1-f*.12)+' 1)">';
      path('M-16 1V-11H16V1Z',ink?haze:'#5a2430');
      path('M-16 1V-11H-4V1ZM-23 0Q-8 -3 -5 -11H5Q10 -3 23 0V-1H-23Z',dark,.6);
      path('M-22 -13Q-18 -9 -5 -16L0 -19L6 -15Q18 -9 22 -13L18 -8H-18Z');
      path('M-21 -12Q-15 -9 0 -18Q15 -9 21 -12Q18 -7 0 -16Q-15 -8 -21 -12',haze,.9);
      for(var m=-14;m<=12;m+=4)path('M'+m+' -6h2v4h-2Z',ink||roll(4)===0?dark:light);
      s+='</g>';
    }
    path('M-1 '+(-10*n-7)+'l1 -9l1 9Z');
    s+='</g>';
  }
  tower(305,76,.61,2);tower(341,65,1.04,4);tower(369,68,.79,2);
  function pine(x,y,h){
    s+='<g transform="translate('+x+' '+y+') scale('+h+')">';
    path('M-1 0L0 -28L1 0M0 -31L-5 -20L-2 -21L-9 -14L-4 -15L-12 -7L-6 -9L-13 -2L0 -5L13 -3L7 -9L11 -7L4 -16L9 -13L3 -22L6 -20Z');
    s+='</g>';
  }
  path('M0 68L45 74L90 88L132 92L74 96L155 108L0 116Z');
  for(i=0;i<20;i++)pine(i*5,75+i*.85,(21-i+roll(12))/20);
  for(i=0;i<14;i++)pine(276+i*10,90-roll(8),.25+roll(6)/10);
  pine(392,95,2.1);pine(12,101,2.4);
  path('M0 66Q21 27 65 21L104 3L77 18L150 12L181 1L153 15L103 18L135 36L96 19L60 27L86 39L52 29Q23 39 0 88M0 53L8 21L2 0L16 25L50 1L23 34Z');
  for(i=0;i<21;i++){
    var x=roll(168);var y=27-x*.105+roll(19)-12;
    if(violet||ink){
      for(j=0;j<6;j++)dot(x+roll(18),y+roll(12)-6,1+roll(3),bloom,'.8');
    }else path('M'+x+' '+y+'q6 -10 14 -6q10 -3 16 6l-12 -1l-4 3l-5 -3Z');
  }
  for(i=0;i<22;i++)path('M'+roll(300)+' '+roll(98)+'q-4 1 -4 4q4 -1 4 -4',violet||ink?bloom:haze,.85);
  for(i=0;i<5;i++)path('M'+(176+roll(55))+' '+(14+roll(23))+'q3 -1 5 1q2 -3 6 -3q-4 1 -6 5Z');
  return s+'</svg>';
}

const HEAD='62 40 276 276',CARD='66 48 268 321',cache=new Map();
/* what the drawing tool doesn't know: a blindfold, stitches */
const EX={blind:'<path d="M98 212 C150 200 250 200 302 212 L300 258 C250 266 150 266 100 258Z" fill="#15121c" stroke="#1c1418" stroke-width="3.6"/><path d="M104 226 Q200 214 296 226 M104 244 Q200 236 296 244" stroke="#3a3548" stroke-width="3" fill="none"/>',
 stitch:'<g stroke="#5a4a58" stroke-width="3.4" fill="none" stroke-linecap="round"><path d="M200 172 V322 M112 262 H288"/><path d="M192 186h16M192 206h16M192 286h16M192 306h16M130 254v16M150 254v16M250 254v16M270 254v16"/></g>',
 brow:'<g stroke="#4a2a30" stroke-width="3.6" fill="none" stroke-linecap="round"><path d="M112 178 Q200 162 288 178"/><path d="M128 168v18M146 165v18M164 162v18M182 161v18M200 160v18M218 161v18M236 162v18M254 165v18M272 168v18"/></g>',
 moust:'<path d="M200 288 C178 280 150 290 128 310 C156 306 180 304 200 298 C220 304 244 306 272 310 C250 290 222 280 200 288Z" fill="#e4e2e8" stroke="#1c1418" stroke-width="3.4"/>',
 lines:'<path d="M134 262 q12 7 24 5 M266 262 q-12 7 -24 5" stroke="#7a3a34" stroke-width="4" stroke-linecap="round" fill="none"/>',shadow:''};
const U={outfit:'uchiha',shirt:'#20243a'};
const P={suzu:{sex:'f',age:15,hair:'#4b3024',style:'bob',eye:'gold',mood:'happy',...U},goro:{age:16,wide:1,hair:'#2a2430',style:'crop',eye:'brown',skin:1,mood:'calm',...U},
 kiri:{sex:'f',age:33,hair:'#2f2a3a',style:'tail',eye:'grey',scar:'cheek',...U},mei:{sex:'f',age:28,hair:'#c3d3ea',style:'side',eye:'violet',mood:'grin',shirt:'#1f2430',bg:['#4a5a78','#141a2a']},
 gojo:{age:28,hair:'#f1f3f8',style:'spiky',eye:'blue',mood:'grin',x:'blind',outfit:'uchiha',shirt:'#1a1a26',bg:['#4d7fa8','#101c30']},naobito:{age:70,style:'tail',eye:'gold',mood:'grin',x:'moust',outfit:'robe',shirt:'#5a4a3c'},
 rei:{sex:'f',age:19,hair:'#8a5a34',style:'buns',eye:'green',mood:'grin',shirt:'#4a5a44'},nakano:{age:61,style:'crop',eye:'brown',mood:'happy',stubble:1,shirt:'#20243a'},haru:{age:8,hair:'#3a2a26',style:'crop',eye:'blue',mood:'happy',shirt:'#c9782f'},
 gran:{sex:'f',age:74,style:'buns',eye:'brown',outfit:'robe',shirt:'#6e3a3a'},elder:{age:80,style:'long',eye:'grey',beard:1,mood:'angry',outfit:'robe',shirt:'#3a3540'},mio:{sex:'f',age:15,hair:'#262338',style:'long',eye:'teal',mood:'calm',shirt:'#3f5a68',bg:['#3f7f92','#0f2430']},
 junpei:{age:16,hair:'#1f1d2b',style:'side',eye:'black',mood:'sad',shirt:'#2a2730'},itsuki:{age:17,hair:'#2a2430',style:'tail',eye:'blue',mood:'calm',...U},
 mahito:{age:24,hair:'#a9bccd',style:'long',skinTone:['#d9dde6','#a9b2c4'],eyeL:'#5f86b8',eyeR:'grey',mood:'happy',x:'stitch',shirt:'#1a1820',bg:['#3f5a68','#0e161c']},nanami:{age:27,hair:'#e6cf86',style:'crop',eye:'brown',glasses:1,shirt:'#c9b48a',bg:['#a8905a','#2e2414']},
 yuji:{age:15,hair:'#e08aa0',style:'crop',eye:'brown',skin:1,mood:'sad',x:'lines',outfit:'uchiha',shirt:'#a8202c'},monk:{age:38,hair:'#1f1d2b',style:'long',eye:'black',mood:'grin',x:'brow',outfit:'robe',shirt:'#3a3428',bg:['#6b5a2c','#1a1408']}};
Object.assign(P,{riko:{sex:'f',age:14,hair:'#262338',style:'tail',eye:'blue',mood:'happy',shirt:'#2c3550',bg:['#3f7f92','#0f2430']},geto:{age:27,hair:'#1f1d2b',style:'tail',eye:'violet',mood:'happy',outfit:'robe',shirt:'#3a3428',bg:['#6b5a2c','#1a1408']},twins:{sex:'f',age:15,hair:'#d9b25a',style:'buns',eye:'brown',mood:'sad',shirt:'#2a2430'},
 megumi:{age:15,hair:'#1c1f2e',style:'wild',eye:'teal',mood:'angry',outfit:'uchiha',shirt:'#1c2236',bg:['#3b4f6f','#10141f']},nobara:{sex:'f',age:16,hair:'#b5653f',style:'bob',eye:'gold',mood:'grin',outfit:'uchiha',shirt:'#1c2236',bg:['#a8603a','#2a120a']},maki:{sex:'f',age:16,hair:'#22302c',style:'tail',eye:'gold',mood:'calm',glasses:1,outfit:'uchiha',shirt:'#1c2236',bg:['#3f6f52','#0e1f16']},
 mai:{sex:'f',age:16,hair:'#22302c',style:'bob',eye:'gold',mood:'grin',outfit:'uchiha',shirt:'#22242e',bg:['#3f6f52','#0e1f16']},yuta:{age:17,hair:'#1f1d2b',style:'side',eye:'blue',mood:'sad',outfit:'uchiha',shirt:'#e6e4ea',bg:['#7a7fa8','#1a1a2c']},naoya:{age:27,hair:'#d9b04a',style:'duck',eye:'gold',mood:'grin',outfit:'robe',shirt:'#e6e0d2',bg:['#a8905a','#2e2414']},
 choso:{age:24,hair:'#2e2a2c',style:'buns',eye:'violet',mood:'sad',x:'band',outfit:'robe',shirt:'#d8cdb8',bg:['#6f3a4a','#200c14']},higuruma:{age:36,hair:'#1f1d2b',style:'duck',eye:'black',mood:'calm',shirt:'#22242e',bg:['#5a5a66','#14141a']},hakari:{age:19,hair:'#2a2430',style:'crop',eye:'brown',mood:'grin',stubble:1,shirt:'#c9a25a',bg:['#b5903a','#2e2008']},
 angel:{sex:'f',age:16,hair:'#e8dcc0',style:'bob',eye:'blue',mood:'calm',shirt:'#e6e0d2',bg:['#c9b87a','#3a2e14']},yuki:{sex:'f',age:33,hair:'#e6cf86',style:'long',eye:'brown',mood:'grin',shirt:'#2a2430',bg:['#a8603a','#2a120a']},takaba:{age:35,hair:'#1f1d2b',style:'bob',eye:'brown',mood:'happy',shirt:'#3f7f92',bg:['#c98a3a','#3a200a']},
 shoko:{sex:'f',age:28,hair:'#5a3b2c',style:'long',eye:'brown',mood:'calm',shirt:'#e6e4ea',bg:['#5a6f78','#141c20']},sukuna:{age:15,hair:'#1c1f2e',style:'wild',eye:'#b3323c',mood:'grin',x:'lines',outfit:'robe',shirt:'#e6e0d2',bg:['#a3121f','#1a0408']},ogi:{age:52,hair:'#2a2430',style:'tail',eye:'black',mood:'sad',x:'moust',outfit:'robe',shirt:'#3a3540'},
 inumaki:{age:17,hair:'#ddd6c6',style:'spiky',eye:'violet',mood:'calm',outfit:'uchiha',shirt:'#1c2236'},tokita:{sex:'f',age:67,style:'bob',eye:'grey',mood:'calm',glasses:1,outfit:'robe',shirt:'#4a3a2a',bg:['#6b4a2c','#1a1008']},nun:{sex:'f',age:19,hair:'#23202a',style:'bob',eye:'brown',mood:'calm',outfit:'robe',shirt:'#3a3640',bg:['#8d3b4a','#1f0d12']},snow:{sex:'f',age:30,hair:'#dfeaf2',style:'long',eye:'blue',mood:'sad',skinTone:['#eef4fa','#c3d6e6'],outfit:'robe',shirt:'#f4f9ff',bg:['#8fb6cf','#16222e']},kiji:{age:8,hair:'#e0402a',style:'wild',eye:'gold',mood:'grin',skinTone:['#b9774a','#8a5230'],shirt:'#3f7a4a',bg:['#2f7a7c','#0b2022']},
 kura:{age:44,hair:'#3a3236',style:'side',eye:'brown',mood:'sad',glasses:1,shirt:'#3a4252',bg:['#56606f','#14171d']},ushio:{age:23,hair:'#2a2430',style:'messy',eye:'#8fb7c9',mood:'grin',shirt:'#d8b23a',bg:['#3f6a78','#0d1a20']},ayane:{sex:'f',age:31,hair:'#3a2a26',style:'tail',eye:'brown',mood:'calm',shirt:'#e9eef0',bg:['#7fa39a','#16211e']},rinka:{sex:'f',age:22,hair:'#c8527e',style:'half',eye:'gold',mood:'happy',shirt:'#f2d7e4',bg:['#b0487a','#260a18']},
 abe:{age:71,hair:'#cfc9c2',style:'crop',eye:'grey',mood:'happy',shirt:'#f2ece0',bg:['#b58a55','#2a1b0c']},satake:{age:27,hair:'#a5432f',style:'undercut',eye:'green',mood:'grin',shirt:'#6a2430',bg:['#c9962f','#2a1a06']},chiyo:{sex:'f',age:83,hair:'#e4e2de',style:'buns',eye:'grey',mood:'calm',outfit:'robe',shirt:'#55606a',bg:['#77706a','#1a1715']},uto:{age:39,hair:'#1f2a3a',style:'crop',eye:'blue',mood:'sad',stubble:1,shirt:'#24364f',bg:['#3d5f86','#0b1420']},noritoshi:{age:18,hair:'#1f1d2b',style:'long',eye:'black',mood:'calm',outfit:'robe',shirt:'#e6e0d2'}});
EX.band='<path d="M150 236L250 236 250 248 150 248Z" fill="#3a1a24" opacity=".85"/>';
const ANY=['#2a2430','#3a2a26','#5a3b2c','#8a5a34','#a5432f'],M=['spiky','duck','crop','wild','tail','side','messy','undercut','curls'],F=['long','bob','side','buns','tail','waves','half','twin'],M0=M.slice(0,6),F0=F.slice(0,5); // the short lists: faces from before there were more hairstyles stay as they were
const C={gojo:{hair:['#f1f3f8','#e4e8f0'],eye:['blue']},zenin:{hair:['#22302c','#23252e'],eye:['green','gold']},kamo:{hair:['#1f1d2b','#2e2a2c'],eye:['black','brown']},fushiguro:{hair:['#1c1f2e'],eye:['teal'],m:['spiky','wild']},kugisaki:{hair:['#b5653f','#a8553a'],eye:['brown','gold']},
 inumaki:{hair:['#ddd6c6','#cfc7b4'],eye:['violet']},okkotsu:{hair:['#1f1d2b','#262338'],eye:['blue','black']},kurogane:{hair:['#4a4c56','#33353e'],eye:['grey']},mizuchi:{hair:['#24425a','#2c3a58'],eye:['teal','blue']},none:{hair:ANY,eye:['brown','black','green','gold']}};
function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0;}
BD.look=function(G,age){const c=C[G.clan]||C.none,h=hash((G.name||'')+G.clan+G.sex),p=(a,n)=>a[(h>>>n)%a.length],a=G.av||{};
 return {sex:G.sex,age:age==null?(G.child?G.child.age:15):age,hair:a.hair||p(c.hair,2),style:a.style||p(G.sex==='f'?c.f||(G.lk===0?F0:F):c.m||(G.lk===0?M0:M),5),dye:a.dye==='none'?'':a.dye||'',hair2:a.hair2||'#d8394a',eye:a.eye||(G.six?'#58c8f4':p(c.eye,9)),skin:a.skin!=null?a.skin:[0,0,1,1,2][(h>>>12)%5],mood:G.hp<.35?'sad':'calm',...(G.side==='curse'?{outfit:'robe',shirt:'#4a2a3a'}:U),...(G.child?{outfit:'shirt',shirt:'#6e3a3a'}:{})};};
BD.faceOf=function(o,x){x=x||{};const k=JSON.stringify([o,x]);let r=cache.get(k);if(!r){let s=draw({village:'none',...o,view:x.view==='card'?CARD:HEAD});if(o.x)s=s.replace(/<\/svg>$/,EX[o.x]+'</svg>');
 r='<img class="face '+(x.cls||'')+'" alt="'+(x.alt||'')+'" src="data:image/svg+xml,'+encodeURIComponent(s)+'">';if(cache.size>200)cache.clear();cache.set(k,r);}return r;};
BD.face=function(id,x){if(id==='me')return BD.faceOf(BD.look(BD.G),x);let o=P[id];if(!o)return '';if(BD.G&&BD.G.child){const a=o.age-(15-BD.G.child.age);o={...o,age:Math.max(4,a),x:'',stubble:0};if(id==='gojo')o.glasses=1;if(id==='geto'&&a<17){o.outfit='uchiha';o.shirt='#1c2236';}}
 if(id==='yuji'&&!(BD.G&&BD.G.f.shibuyadone))o={...o,x:'',mood:'happy'};if(id==='gojo'&&BD.G&&BD.G.f&&BD.G.f&&BD.G.f.opendone)o={...o,x:''};return BD.faceOf(o,x);};
BD.HAIR=['#1f1d2b','#2b3040','#3a2a26','#5a3b2c','#8a5a34','#b5653f','#a5432f','#d8394a','#7d1424','#e08aa8','#d76fd0','#7b5cb8','#3b4f8f','#4aa0d8','#3aa0a8','#3f7a5a','#9ac05a','#c9a25a','#f0d98c','#e8dcc0','#a9aeba','#f1f3f8'];
BD.EYES=['#5b3a26','#2a2228','#3f86c6','#3f9068','#7b5cb8','#3aa0a8','#c08a2a','#7d8794','#b3323c'];BD.SKINS=SKIN.map(s=>s[0]);
BD.STYLES={spiky:'Spiky',messy:'Messy',crop:'Short',buzz:'Shaved',slick:'Slicked back',undercut:'Undercut',mohawk:'Mohawk',duck:'Swept back',wild:'Mane',side:'Over one eye',bowl:'Bowl cut',curls:'Curls',afro:'Afro',locs:'Locs',tail:'Tied up',knot:'Top knot',half:'Half up',long:'Long',waves:'Waves',hime:'Straight fringe',bob:'Bob',buns:'Buns',twin:'Two tails',braid:'One plait',braids:'Two plaits'};
document.documentElement.style.setProperty('--vista','url("data:image/svg+xml,'+encodeURIComponent(clanVista())+'")');
})();
