/* Keep the existing fallback art for techniques awaiting their own films. */
(function(){
var BD=window.BD=window.BD||{},TAU=Math.PI*2;
var LOOK={blood:['#ff2038','threads'],speech:['#ffffff','rings'],straw:['#d9a066','nails'],spirit:['#8d5bd6','drops'],boogie:['#ff8bb0','grid'],ratio:['#f2c14e','lines'],iron:['#ff7a33','nails'],water:['#3fa9d6','waves'],none:['#eee3d6','lines']};
var SHAPE={
 rings:function(g,w,h,t){for(var i=0;i<26;i++){var r=((i/26+t*.5)%1);g.globalAlpha=r;g.lineWidth=1+r*7;g.beginPath();g.arc(w/2,h/2,Math.pow(r,2)*h*.8,0,TAU);g.stroke();}},
 drops:function(g,w,h,t){for(var i=0;i<46;i++){var x=(i*97.3)%w,y=h-((t*(.5+i%5*.16)+i*.137)%1)*h*1.1;g.globalAlpha=.75;g.beginPath();g.ellipse(x,y,10+i%7*7,(20+i%5*12),0,0,TAU);g.fill();}},
 grid:function(g,w,h,t){for(var i=0;i<24;i++){var a=(t*24|0)===i%24;g.globalAlpha=a?1:.28;var c=i%4,r=i/4|0;g.strokeRect(w*(.06+c*.225),h*(.05+r*.152),w*.2,h*.13);if((t*48|0)%24>=i)g.fillRect(w*(.08+c*.225),h*(.06+r*.152),w*.16*t,h*.11);}},
 threads:function(g,w,h,t){g.lineWidth=2.5;for(var i=0;i<44;i++){g.globalAlpha=.8;g.beginPath();g.moveTo((i*61)%w,0);g.lineTo((i*61)%w+((i*137)%w-(i*61)%w)*Math.min(1,t*2),h*Math.min(1,t*2.2-(i%9)*.06));g.stroke();}},
 nails:function(g,w,h,t){for(var i=0;i<40;i++){var x=(i*83)%w,y=(i*149)%h,k=Math.max(0,Math.min(1,t*3-i*.05));if(!k)continue;g.globalAlpha=k;g.save();g.translate(x,y-(1-k)*h*.5);g.rotate((i%7-3)*.12);g.fillRect(-3,-46,6,60);g.fillRect(-11,-50,22,7);g.restore();}},
 lines:function(g,w,h,t){g.lineWidth=3;for(var i=0;i<30;i++){var y=h*i/29,k=Math.min(1,Math.max(0,t*2.6-i*.03));g.globalAlpha=.8;g.beginPath();g.moveTo(0,y);g.lineTo(w*.7*k,y);g.stroke();g.beginPath();g.moveTo(w*.7,y-9);g.lineTo(w*.7,y+9);g.stroke();}},
 waves:function(g,w,h,t){for(var i=0;i<12;i++){g.globalAlpha=.16+i*.03;g.beginPath();g.moveTo(0,h);for(var x=0;x<=w;x+=12)g.lineTo(x,h-(h*1.2*Math.min(1,t*1.7))+i*h*.09+Math.sin(x/60+t*9+i)*14);g.lineTo(w,h);g.fill();}}};
BD.DOMAINS=BD.DOMAINS||{};
Object.keys(LOOK).forEach(function(id){BD.DOMAINS[id]=function(cv,done){var L=LOOK[id],g=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,t0=performance.now(),D=BD.TECHS[id].dom;cv.width=w*d;cv.height=h*d;g.scale(d,d);
  function f(now){if(cv.stop)return;var t=Math.min(1,(now-t0)/3200),i;g.globalAlpha=1;g.fillStyle='#0c0204';g.fillRect(0,0,w,h);g.save();g.beginPath();g.arc(w/2,h/2,Math.min(1,t*5)*h,0,TAU);g.clip();g.fillStyle='#26060c';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=L[0];SHAPE[L[1]](g,w,h,t);g.restore();
    if(t>.18){g.globalAlpha=Math.min(1,(t-.18)*6);var n=D.k.length,s=Math.min(w*.4,h*.74/n);g.font=s+'px Yuji';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='#0c0204';g.fillStyle='#e0263a';for(i=0;i<n;i++){var y=h/2+(i-(n-1)/2)*s*1.02;g.strokeText(D.k[i],w/2,y);g.fillText(D.k[i],w/2,y);}}
    if(t<1)requestAnimationFrame(f);else done();}
  requestAnimationFrame(f);};});
})();

// Blood Domain • full-screen technique films. No libraries or game RNG.
// Coordinates are centered on the scene. The caller owns the canvas and combat outcome.
(function (BD) {
  'use strict';
  const {PI, sin, cos, abs, exp, sqrt, min, max, floor} = Math, TAU=2*PI;
  const clip=x=>max(0,min(1,x)), smooth=x=>clip(x)**2*(3-2*clip(x));
  const ease=x=>1-(1-clip(x))**3, fract=x=>x-floor(x);
  const pulse=(x,k,w)=>exp(-(((x-k)/w)**2));
  const rand=i=>fract(sin(53.78*i+1.191)*21233.57);
  const ink='#050308', paper='#fff6df';

  function brush(ctx) {
    const c=ctx;
    function at(x,y,angle,w,h,body,alpha=1) {
      if(alpha<=0||!w||!h)return;
      c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);c.globalAlpha*=clip(alpha);
      body();c.restore();
    }
    function fill(x,y,w,h,f) {c.fillStyle=f;c.fillRect(x,y,w,h)}
    function line(points,f,w=1) {
      c.beginPath();c.moveTo(points[0],points[1]);
      for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
      c.lineWidth=w;c.strokeStyle=f;c.stroke();
    }
    function path(d,f,e,w=1) {
      const p=typeof d==='string'?new Path2D(d):d;
      if(f){c.fillStyle=f;c.fill(p)}
      if(e){c.lineWidth=w;c.strokeStyle=e;c.stroke(p)}
    }
    function spot(x,y,r,f) {
      if(r<=0)return;
      c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill();
    }
    function arc(x,y,r,e,w=1,lo=0,hi=TAU) {
      if(r<=0)return;
      c.beginPath();c.arc(x,y,r,lo,hi);c.lineWidth=w;c.strokeStyle=e;c.stroke();
    }
    function ramp(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
    function grad(x,y,X,Y,...f){return ramp(c.createLinearGradient(x,y,X,Y),f)}
    function halo(x,y,r,col,a=1) {
      if(r<=0||a<=0)return;
      const prev=c.globalAlpha;c.globalAlpha*=clip(a);
      fill(x-r,y-r,r*2,r*2,ramp(c.createRadialGradient(x,y,0,x,y,r),[col,col+'5a',col+'16',col+'00']));
      c.globalAlpha=prev;
    }
    function flare(x,y,r,col,a=1){
      at(x,y,0,1,.072,()=>halo(0,0,r,col),a);
      at(x,y,0,.066,1,()=>halo(0,0,r*.44,col),a);
      halo(x,y,r*.2,col,a);spot(x,y,r*.025,paper);
    }
    function font(text,x,y,size,face,col,spacing=0,limit=360){
      c.font='700 '+size+'px '+face;c.fillStyle=col;c.textAlign='center';
      if('letterSpacing' in c)c.letterSpacing=spacing+'px';
      c.fillText(text,x+spacing/2,y,limit);
    }
    return {c,at,fill,line,path,spot,arc,grad,halo,flare,font};
  }

  // This paper is painted once per shot. Static fine detail stays sharp on lower tiers.
  function layer(width,height,density,paint){
    const sheet=document.createElement('canvas');
    sheet.width=Math.ceil(width*density);sheet.height=Math.ceil(height*density);
    const ctx=sheet.getContext('2d');
    ctx.setTransform(density,0,0,density,sheet.width/2,sheet.height/2);
    paint(brush(ctx));
    return (c)=>c.drawImage(sheet,-width/2,-height/2,width,height);
  }
  function streaks(b,n,t,origin,run,limit,tint,width=1) {
    const {line}=b;
    for(let i=0;i<n;i++){
      const r=rand(i+42)*TAU,v=fract(rand(i+77)+t*(.2+.49*rand(i))),a=origin+v*v*limit;
      const z=run*(.07+.93*rand(i+324))*v;
      line([a*cos(r),a*sin(r),(a+z)*cos(r),(a+z)*sin(r)],tint,(.3+rand(i+142))*width)
    }
  }
  function title(b,name,mark,t,d,short){
    const {c,at,font,fill,line}=b;
    const alpha=short?0:smooth((t-.21)/.4)*(1-smooth((t-2.03)/.42));
    if(!alpha)return;
    const y=min(300,d.h*.39);
    at(0,y+11*(1-alpha),0,1,1,()=>{
      fill(-d.w/2,-100,d.w,245,b.grad(0,-100,0,145,'#08040b00','#070408bc','#08030800'));
      const serif='"Noto Serif CJK JP","Yu Mincho",serif';
      c.shadowColor='#08040a';c.shadowBlur=6;
      font('領域展開',0,-43,12,serif,'#ffbdb2',6);
      for(const z of [-1,1])line([49*z,-48,(49+54*alpha)*z,-48],'#e15354',1);
      font(mark,0,-8,26,serif,paper,4);
      font(name.toUpperCase(),0,17,12,'Arial,sans-serif',paper,2,340);
    },alpha);
  }

  // Unlimited Void. Space folds around an empty pupil. The star field and dust
  // streams accelerate at different depths until the horizon passes the viewer.
  function cosmos(d) {
    const sky=layer(1130,1130,1,({c,fill,spot,halo,flare,at})=>{
      fill(-565,-565,1130,1130,'#03020b');
      c.globalCompositeOperation='lighter';
      for(let i=0;i<145;i++){
        const a=i*.19,f=rand(i)*115,b=117+f+88*sin(a*3.1);
        const x=cos(a)*b*1.35,y=sin(a)*b+31;
        halo(x,y,23+137*rand(i+7),['#361a98','#1145cc','#173b70','#8d2ba0','#175c91'][i%5],.1+.2*rand(i+2))
      }
      for(let i=0;i<6600;i++){
        const a=rand(i)*TAU,r=56+rand(i+7)**1.54*654,x=r*cos(a),y=r*sin(a);
        const size=.13+1.03*rand(i+337)**7;
        spot(x,y,size,['#9dcbff87','#86d0f354','#ddccffc7','#efecff80'][i%4]);
        if(i%149===0)at(x,y,-.17,1,1,()=>flare(0,0,10+rand(i)*43,'#a1eeff',.9));
      }
    });
    const dust=layer(1050,1050,1.35,({c,spot,arc,at,path})=>{
      for(let i=0;i<350;i++){
        const a=rand(i+78)*TAU,r=85+rand(i)*243;
        arc(0,0,r,['#71ecff48','#eeeeff56','#885de559','#b4c7fc21'][i%4],.28+rand(i+19)*1.25,a,a+.53*rand(i+88));
      }
      for(let i=0;i<7200;i++){
        const r=88+rand(i+73)**2*238,a=i*2.39+sin(r)*.1;
        const x=cos(a)*r,y=sin(a)*r;
        spot(x,y,.23+.88*rand(i+1),i%3?'#bdedff99':'#8c8dff8d')
      }
      for(let j=0;j<82;j++)at(0,0,j*2.39,1,1,()=>{
        let y=100+rand(j)*80;
        path('M0 '+y+'q'+(15+74*rand(j+6))+' -5 61 -28L8 '+(y-3)+'Z','#abfaff48')
      })
    });
    return function voidShot(b,t){
      const {c,at,fill,spot,arc,grad,halo,flare,line}=b;
      const fold=smooth((t-.34)/1.46),hit=t-3.59,slam=ease(hit/.57),pass=smooth((hit-.59)/1.14);
      const zoom=.18+.86*fold+.16*smooth(t/3.5)+.47*slam+5.4*pass;
      const y=-18-26*fold;
      fill(-d.w,-d.h,d.w*2,d.h*2,'#020109');
      at(0,y,t*.028,1+pass*1.7,1+pass*1.7,()=>sky(c),fold*.85);
      at(0,y,-.29+.12*sin(t*1.45),zoom,zoom,()=>{
        c.globalCompositeOperation='lighter';
        halo(0,0,260,'#003bff',.66);
        const pitch=.2+.23*sin(t*.79)**2;
        at(0,0,-.04,1.79,pitch,()=>{
          halo(0,0,328,'#39adff');at(0,0,.82*t,1,1,()=>dust(c));
        });
        at(0,0,-t*.096,.92,.92,()=>dust(c),.41);
        for(let i=0;i<56*d.q;i++){
          const a=rand(i)*TAU+.12*t*(i%4+1),r=86+rand(77+i)*36+3*sin(t+i);
          arc(0,0,r,i%5?'#84f4ff90':'#cfa9ffb5',.3+rand(i)*2.1,a,a+.42);
        }
        halo(0,0,148,'#46c9ff',.78);
        c.globalCompositeOperation='source-over';
        const radius=83+3*sin(t*2.8);
        spot(0,0,radius,'#000007');arc(0,0,radius,'#efffff',2.4);
        for(let j=0;j<3;j++)arc(0,0,radius+4+j*3,'#cfffff77',.6);
        at(0,0,0,1,1,()=>{
          c.beginPath();c.rect(-480,0,960,180);c.clip();c.globalCompositeOperation='lighter';
          at(0,0,0,1.73,pitch,()=>at(0,0,.82*t,1,1,()=>dust(c)),.84);
        });
        at(0,0,0,1,.059,()=>halo(0,0,379,'#9ccfff',.85));
        for(const z of [-1,1]){
          line([z*14,0,z*336,0],'#e8ffffba',.9);
          flare(z*radius,0,96+22*sin(t*4+z),'#86edff');
        }
        // Interference fringes run back toward the vanishing point.
        c.globalCompositeOperation='lighter';
        for(let i=0;i<22*d.q;i++){
          const a=i*2.4+sin(i)*.27, k=fract(rand(i)+t*.29);
          arc(0,0,83*k,'#7bdcff62',.62,a,a+.19);
        }
        spot(0,0,2,'#ffffff');
      },smooth((t-.1)/.4));
      at(0,y,0,1,1,()=>{
        c.globalCompositeOperation='lighter';
        streaks(b,220*d.q,t*.82+slam*.61,46+65*fold,10+260*pulse(hit,.12,.33),513,'#a8e7ffab');
        for(let j=0;j<30*d.q;j++){
          const a=j*2.39+t*.1,r=112+375*fract(rand(j)+t*.21);
          at(r*cos(a),r*sin(a),a,r/214,r/214,()=>line([0,0,2,0,4,0,18,0],j%2?'#9cc9ff80':'#f3edff73',1.8));
        }
        flare(0,0,238*(1-fold)+24,'#7ccfff',1-fold);
        halo(0,0,600,'#ffffff',pulse(hit,0,.071));
      });
      // One last light deep inside the void.
      at(0,y,0,1,1,()=>flare(0,0,66,'#bbdeff'),pass);
    }
  }
  // Chimera Shadow Garden. The surface of one black pool becomes a pack.
  function garden(d){
    const fog=layer(970,1060,1.3,({c,fill,grad,line,spot,path,halo,at})=>{
      fill(-485,-530,970,1060,grad(0,-510,0,410,'#020a11','#082c36','#3bbcaf','#154a54','#010810'));
      halo(-78,-145,275,'#9bffd5',.68);
      for(let j=0;j<20;j++){
        const x=rand(j)*690-340,y=21+142*rand(j+18);
        at(x,y,.06*sin(j),1,1,()=>{
          path('M-16 20L-8 -260L-66 -356L-2 -288L-11 -720H8L15 -270L54 -317L2 -232L4 -34L57 22Z','#010d18');
          for(let k=0;k<8;k++)line([0,-77*k,34,-102*k,80,-105*k],'#030a13',2)
        },.31+rand(j)*.49);
      }
      for(let j=0;j<96;j++){
        const x=rand(j)*960-480,y=-220+413*rand(j+16);
        at(x,y,.12*sin(j),1,.21,()=>halo(0,0,45+rand(j+24)*176,'#acffdb',rand(54+j)*.5))
      }
      // A broken timber gate, almost submerged.
      at(-32,-102,-.13,1.17,1.17,()=>{
        path('M-127 -112Q-17 -78 131 -112L115 -94L-8 -80L-120 -98Z','#03121a');
        for(const z of [-1,1])at(0,0,0,z,1,()=>{
          path('M-88 -99L-69 -94L-96 182L-116 183Z','#10202a');
          path('M-88 -80L-80 -79L-107 144Z','#297470');
        });
        path('M-104 -63L93 -65L109 -54L-113 -53ZM-7 -91L8 -91L11 -56H-9Z','#0a1a20');
        path('M-81 -50Q-12 -1 77 -51',null,'#0e1e21',2.2);
        for(let i=-3;i<=3;i++)at(i*19,-26-i*i*1.35,.17*i,1,1,()=>path('M0 0L-5 16L0 21L-5 30L8 16L3 13L7 1Z','#d4e5cf'));
      });
      for(let j=0;j<1600;j++)spot(840*rand(j)-420,920*rand(j+181)-490,.3+rand(j+88),j%3?'#0715214b':'#70d6ac6c');
    });
    function beast(b,x,y,side,s,dive,t){
      const {at,path,line,spot,halo,flare,grad}=b;
      at(x,y,-.09*side+.14*sin(t*3)*side,s*side,s,()=>{
        for(const z of [-1,1])at(0,0,0,z,1,()=>{
          // Flowing mane, rising in waves against gravity.
          for(let j=0;j<7;j++){
            const l=41*sin(t*4+j*.83),x=87+j*8;
            path('M48 -18Q'+x+' '+(-80+l)+' '+(124+l)+' '+(-145+j*63)+'Q113 '+(j*26)+' 51 149Z',ink,j%3===1?'#195256':null,1);
          }
          path('M0 -71Q32 -65 75 -135Q98 -97 76 -14L101 -30L89 14Q165 71 158 235L44 300L-2 143Z',ink,'#246066',2);
          path('M72 -112Q95 -59 63 -18L74 -71L42 -51L58 -68ZM37 -39Q19 -44 3 -16Q17 -31 62 -22L46 -35M51 35Q138 23 121 132Q92 46 72 87L83 65L63 70Z','#15383e');
          path('M7 14L21 -6L62 -10Q35 16 7 14Z','#83f7cf');
          path('M13 11L31 -2L53 -5Z','#ffffea');
          halo(30,3,35,'#30ffd8',.8);flare(35,0,59,'#5dffcb',.7);
          for(let i=0;i<5;i++)line([56+i*4,11+i*6,39+i*5,35+i*6,64+i*6,22+i*5],'#224149',1.1);
        });
        at(0,51,0,1,.28+.76*dive,()=>{
          path('M-57 -6Q0 -29 57 -6L44 74Q9 148 -40 82Z','#030208','#335155',3);
          path('M-40 70Q0 21 41 74Q6 132 -40 70Z',grad(0,42,0,95,'#07101b','#1c7875'));
          for(let i=-5;i<=5;i++){
            const l=abs(i)===4?48:13+rand(i)*11;
            at(i*9,-3-i*i*.49,i*.043,1,1,()=>path('M-5 -2L4 -3L-2 '+l+'Z','#d9f5d6'));
            at(i*7,87-i*i*1.13,-i*.056,.81,-.74,()=>path('M-5 -2L4 -3L-1 '+l+'Z','#84c6b0'));
          }
        });
        path('M-32 19Q-20 1 4 -2Q37 6 46 32L37 53L3 35L-45 54Z','#0a151d');
        path('M-26 24Q0 14 26 24L3 39Z','#030407','#264e4c',1.5);
        for(let i=0;i<4;i++)spot(-29+7*i,31+i,1,'#426b66');
      });
    }
    return function pool(b,t){
      const {c,at,line,spot,path,arc,grad,fill,halo}=b;
      const rise=smooth((t-.05)/1.34),hit=t-3.63,dive=smooth((t-3.26)/.67);
      const zoom=1+.1*t/5;
      at(0,60*(1-rise),0,zoom,zoom,()=>fog(c));
      for(let i=0;i<96*d.q;i++){
        const x=rand(i)*630-315,y=fract(rand(i+6)+t*(.3+rand(i+8)*.55))*960-490;
        line([x,y,x-5,y+22],'#96f0d788',.65);
      }
      const level=341-299*rise+14*sin(t*2);
      fill(-d.w,level,d.w*2,d.h,grad(0,level,0,442,'#061523','#16474d','#010407'));
      at(-13,level,0,1,.38,()=>halo(0,0,253,'#61ccbb'));
      // The currents run inwards as the water draws back under the chin.
      for(let i=0;i<26*d.q;i++){
        const u=fract(rand(i)+t*.29),h=level+391*u*u;
        at(0,h,0,1,.17,()=>arc(0,0,44+307*u,'#5bd5c3a6',2.1,i+t,i+1.89+t));
      }
      for(const z of [-1,1]){
        const v=ease((t-1.11-z*.32)/1.4);
        at(0,0,0,1,1,()=>{
          const y=level+113-183*v+9*cos(t*4+z);
          beast(b,z*(117+25*dive),y,-z,.58*v,.7,t+z);
        },v);
      }
      const born=ease((t-2.17)/1.22),submerge=smooth((hit-.33)/1.24);
      const s=.62+.37*born+.55*dive+.88*submerge;
      if(born>0)beast(b,5,sin(t*4)*6+level+123-198*born-96*dive+465*submerge,1,s,dive,t);
      for(let j=0;j<13;j++){
        const q=sin(t*3+j),h=level+26+j*16;
        at(0,h,.046*cos(j+t),1,1,()=>{
          path('M-622 20Q-423 -36 -250 4T-56 2Q32 '+(45*q)+' 144 7T611 0V571H-621Z',j===0?'#09232d':'#06121b',j%3?'#164745':'#6bd4b0',1.6);
          for(let k=0;k<7;k++){
            const x=614*fract(rand(j+k*77)+.12*t)-307;
            line([x,8+k,x+31,7+k-2*q,x+57,10+k],'#74baa841',.94)
          }
        },smooth((t-.12-j*.05)/.65));
      }
      // The moving limbs are still connected to the liquid below the frame.
      for(const z of [-1,1])at(0,level,0,z,1,()=>{
        for(let i=0;i<5;i++){
          const x=65+47*i,u=smooth((t-.3-.26*i)/1.34),h=(129+41*i+33*sin(t*3+i+z)+108*dive)*u;
          path('M'+(x-92)+' 350 Q'+(x+112)+' 41 '+x+' '+(-h)+'Q'+(x+61)+' '+(-h+60)+' '+(x+34)+' 280Z','#03070e','#144245',1);
        }
      });
      for(let i=0;i<114*d.q;i++){
        const f=fract(rand(i)+t*.46),x=(rand(i+9)-.5)*(499+355*f),h=level+93-(138+rand(i+54)*320)*sin(f*PI)*rise;
        if(abs(x)<68&&h<level)continue;
        at(x,h,sin(i)*.56,1,1.46,()=>spot(0,0,1+3.1*rand(i+65),i%4?ink:'#67d5bc'));
      }
      for(let j=0;j<14*d.q;j++){
        const x=cos(17*j)*177,y=level+99+rand(j+15)*288;
        at(x,y,sin(j)*.27,1,1,()=>path('M-16 -5Q-4 9 0 0L-6 -4ZM3 2Q11 3 19 -8L5 -4Z','#b0ffcd'),rise*(.5+.47*sin(j+2*t)));
      }
    }
  }
  // Time Cell Moon Palace. A single moving image is divided into twenty-four
  // exposures. Each cell holds its own instant as the palace loses sync.
  function palace(d){
    const wine='#370516',light='#ffcd82',shadow='#170513';
    const bg=layer(954,1090,1.16,({c,fill,spot,line,path,halo,at,grad})=>{
      fill(-477,-545,954,1090,grad(0,-510,0,532,'#140316','#940c38','#cd311c','#500319','#190511'));
      halo(0,-135,347,'#ffb35a',.9);
      spot(0,-119,154,grad(0,-275,0,36,'#ffeca4','#fe9638','#fa472c'));
      for(let j=0;j<620;j++){
        const a=rand(j)*TAU,r=rand(j+31)*140;
        spot(r*cos(a),r*sin(a)-119,18*rand(j+11)**3,'#9b121322');
      }
      for(let j=0;j<78;j++){
        const y=-415+rand(j+12)*354;
        at(rand(j)*615-340,y,-.066,rand(j+.3),.52,()=>{
          path('M-161 8Q-79 4 -61 -5Q15 -32 48 -10L181 -8L42 -2L98 3L-51 1Z',j%3?'#a3242e47':'#ffbb7f63');
        })
      }
      function roof(x,y,s){
        at(x,y,0,s,s,()=>{
          path('M-161 -48Q-139 -18 -77 -34L-19 -73L0 -82L24 -68Q93 -10 161 -48L129 -8L60 2H-66L-137 -13Z',shadow,light,2);
          for(let j=-13;j<=13;j++){
            const x=j*10;
            line([x*.46,-58+abs(j)*1.8,x,-6-j*j*.11],'#c76341',1.25);
          }
          path('M-154 -26Q-11 0 154 -26L136 -11H-135Z',wine,light,2);
          fill(-109,-6,218,87,shadow);
          for(let j=-5;j<=5;j++){
            fill(j*18-6,9,13,51,grad(0,7,0,74,'#b62819','#fda743','#68112b'));
            line([j*18,9,j*18,69],wine,2)
          }
          for(let j=0;j<3;j++)line([-108,21+j*16,108,21+j*16],wine,3);
          for(let z of [-1,1]){
            fill(107*z-5,-13,11,101,'#8e2924');line([107*z,-11,107*z,62],'#ffb65c',2);
            line([129*z,-12,129*z,19],light,1.4);
            spot(129*z,20,7,'#eb3726');halo(129*z,20,22,'#ff9137',.61);
          }
          path('M-118 52H118V74H-118Z',shadow,'#ee6543',1.5);
        });
      }
      for(let z of [-1,1])for(let i=0;i<5;i++){
        const X=z*(99+i*102);roof(X,54-i*22,.49+i*.13);roof(X,108-i*22,.59+i*.13)
      }
      line([0,-149,0,-13],shadow,4);
      for(let i=0;i<11;i++)fill(-2-i*.54,-116+7*i,4+i*1.08,3,shadow);
      for(let i=0;i<4;i++)roof(0,-29+61*i,.56+i*.24);
      fill(-477,209,954,379,grad(0,177,0,501,'#471023','#100315'));
      for(let j=0;j<27;j++){
        const y=197+j*j*.68;
        line([-185-.53*y,y,185+.53*y,y],'#cd5550',1.6);
      }
      for(const z of [-1,1])at(0,0,0,z,1,()=>{
        path('M38 207L212 561H292L53 207Z',wine,'#f8aa66',2);
        for(let i=0;i<28;i++){
          const x=58+i*i*1.7,y=207+i*i*2.4;
          line([x,y,x,y-18-i*5],shadow,7+i*2);spot(x,y-22-i*5,4+i*1.3,'#ffb965');
        }
      });
    });
    // Twenty-four separate segments of a shutter, each with a sliver of emulsion.
    const film=layer(536,536,1.45,({c,path,at,fill,line,arc,spot})=>{
      for(let i=0;i<24;i++)at(0,0,Tau24*i,1,1,()=>{
        path('M-19 -168L-30 -221L26 -224L21 -174Q-8 -152 -38 -168Z','#230415ee','#ffba62',1.2);
        path('M-21 -216L20 -218L16 -180L-15 -176Z',i%2?'#8f2322':'#c44524','#ffde93',1);
        for(let j=0;j<5;j++)for(let z of [-1,1])fill(z*23-1.6,-214+j*7.7,3.3,4,light);
        path('M-14 -207L7 -213L-7 -189L14 -199Q8 -179 -17 -182Z',shadow);
        spot(1,-201,4,'#ffce87');
        line([-30,-230,-23,-244,32,-231,23,-226],light,1);
      });
      for(let r of [157,162,165,227,233])arc(0,0,r,light,r===162?2:.8);
    });
    function cell(b,x,y,r,t,i){
      const {at,c,spot,arc,halo,line}=b;
      at(x,y,t+i,1,.81+.12*sin(t+i),()=>{
        spot(0,0,r,'#7f071b5d');arc(0,0,r,'#ffcb8ba8',1.1);arc(0,0,r*.91,'#ff793999',1.8,0,3.7);
        halo(0,0,r,'#f94f1e',.43);spot(-1,-1,.29*r,wine);spot(r*.07,-r*.12,r*.12,light);
        for(let j=0;j<9;j++)spot(r*.64*cos(j*2.39),r*.63*sin(j*2.39),r*.081,'#ffcc9685')
      })
    }
    return function moonShot(b,t){
      const {c,at,fill,spot,line,arc,halo,grad,path,flare}=b;
      const snap=floor(t*24)/24,hit=snap-3.54,breakup=smooth(hit/.54),settle=smooth((hit-.57)/1.08);
      const zoom=1.48-.48*ease(t/2.5)+.07*snap/5;
      const draw=(target,dt)=>{
        const {at,c,spot,flare,path}=target;
        at(0,0,0,zoom,zoom,()=>bg(c));
        const start=smooth((dt-.22)/1.62),r=.21+.79*start;
        at(0,-119*zoom,dt*.57,.81*r,.81*r,()=>film(c),start);
        for(let j=0;j<24;j++){
          const a=j*Tau24+dt*.57,k=smooth((dt-.7-j*.083)/.3);
          at(0,-119*zoom,a,.81,.81,()=>{
            path('M-1 -161L-17 -115L1 -68L0 -126L16 -150Z','#3c071849',light,.6);
            spot(0,-193,2,light);
            if(floor(dt*24)%24===j)flare(0,-193,61,'#fffada');
          },k)
        }
        // An aperture consuming the moon. Each blade lands one exposed frame late.
        const shut=smooth((dt-2.42)/.97)*(1-.96*settle);
        for(let j=0;j<12;j++)at(0,-119*zoom,j*TAU/12+dt*.22,1,1,()=>{
          path('M-11 -123Q36 -127 66 -105L'+(5+64*(1-shut))+' '+(-109+100*shut)+'L-11 -123',shadow,'#e3622a',.66);
        },shut);
      };
      if(hit<=0||settle===1)draw(b,snap);
      else{
        const pull=breakup*(1-settle);
        fill(-d.w,-d.h,d.w*2,d.h*2,'#17000f');
        // Three rolling exposures. Reuse an exposure between cuts and draw
        // directly into small surfaces to avoid copying the display back to CPU.
        const exposures=d.cells||(d.cells=[]);
        const frame=Math.round(snap*24),n=min(1,sqrt(350000/(d.w*d.h)));
        const W=d.w/4,H=d.h/6,sw=max(1,Math.round(W*n)),sh=max(1,Math.round(H*n));
        for(let idx=0;idx<3;idx++){
          const stamp=frame-idx;
          const slot=exposures[stamp%3]||(exposures[stamp%3]={el:document.createElement('canvas')});
          if(slot.stamp===stamp&&slot.el.width===sw*4&&slot.el.height===sh*6)continue;
          if(slot.el.width!==sw*4||slot.el.height!==sh*6){
            slot.el.width=sw*4;slot.el.height=sh*6;
          }
          const ctx=slot.el.getContext('2d');
          ctx.setTransform(sw/W,0,0,sh/H,2*sw,3*sh);
          ctx.fillStyle=shadow;ctx.fillRect(-d.w/2,-d.h/2,d.w,d.h);
          draw(brush(ctx),stamp/24);slot.stamp=stamp;
        }
        halo(0,-120,334,'#ff401e',.86);
        at(0,-120,.18,1,1,()=>streaks(b,123*d.q,snap,39,185,368,'#ffbd687f'));
        spot(0,-120,41*pull,ink);arc(0,-120,43*pull,light,2);
        flare(0,-120,77*pull,'#ffb363');
        for(let j=0;j<24;j++){
          const row=floor(j/4),col=j%4,x=(col-1.5)*W,y=(row-2.5)*H;
          const k=pull*(.46+.56*rand(j)),size=1-.28*k;
          const dx=k*(29*sin(j*12+snap*3)+.21*x),dy=k*(39*cos(j*.63)+.25*(y+120));
          at(x+dx,y+dy,k*.43*sin(j),size,size,()=>{
            const sheet=exposures[(frame-(pull>.1?j%3:0))%3].el;
            c.drawImage(sheet,sw*col,sh*row,sw,sh,-W/2,-H/2,W,H);
            c.strokeStyle='#ffcb73';c.lineWidth=.25+1.6*k;c.strokeRect(-W/2,-H/2,W,H);
          })
        }
        halo(0,-115,429,'#ffd582',pulse(hit,.09,.11));
      }
      for(let j=0;j<23*d.q;j++){
        const f=fract(rand(j)+snap*(.062+rand(j+91)*.19)),x=cos(j*8.14)*268+29*sin(f*9);
        cell(b,x,530-1046*f,3+24*rand(65+j)**2,snap,j)
      }
      at(0,-104,.8,1,1,()=>flare(0,0,429,'#ffbb7b'),pulse(hit,0,.146));
      for(let z of [-1,1])at(0,0,0,z,1,()=>{
        const x=192+19*sin(snap*2);
        path('M'+x+' -611L162 -422L210 -220L181 81L229 486H410V-585Z','#08030ca5')
      })
    }
  }
  const Tau24=TAU/24;
  // Black Flash. A fist, an instant of compression, then branching ruptures.
  // Generate each fork once. Stroke the red corona before the solid ink center.
  function blackFlash(d){
    const bolts=[];
    for(let i=0;i<11;i++){
      const a=TAU*(i+.33*rand(i))/11,stroke=new Path2D(),forks=new Path2D();
      const p=(s,o)=>[s*cos(a)-o*sin(a),s*sin(a)+o*cos(a)];
      stroke.moveTo(...p(26+rand(i)*32,7));
      for(let j=1;j<16;j++){
        const s=42+j*36,u=rand(123*i+j);
        const offset=sin(j*3.1+i)*24+(u-.5)*53;
        const [x,y]=p(s,offset);
        stroke.lineTo(x,y);
        if(j%2===0){
          const q=a+sin(i+3*j)*1.1;
          forks.moveTo(x,y);
          forks.lineTo(x+37*cos(q),y+36*sin(q));forks.lineTo(x+56*cos(q-.4),y+58*sin(q-.4));
          forks.lineTo(x+97*cos(q),y+111*sin(q));
        }
      }
      bolts.push({stroke,forks});
    }
    function fist(b){
      const {path,at,grad,line}=b;
      path('M-159 91L-55 -53L71 -57L168 60L419 363L119 472Z','#180714','#ee2833',5);
      path('M55 -49L170 63L324 269L183 169L119 114L44 77ZM-113 138L73 364L-126 105','#8f0b22');
      path('M-144 -35L-119 -90L-64 -99L-32 -121L3 -113L48 -125L78 -108L122 -84L137 -3L117 80L55 135L-47 122L-125 75Z','#230610','#13030c',7);
      for(let i=0;i<4;i++)at(-109+62*i,-77+(i-1)**2*6,-.18,.92,1-.056*(i-1)**2,()=>{
        path('M-29 -12L-11 -39L21 -30L35 -7L23 51L-12 69L-40 44Z',grad(0,-37,0,65,'#ffb79b','#d53830','#460817'),ink,5);
        path('M-28 -11L-12 -33L15 -28L-4 -21L-20 1L-14 40L-31 31ZM-27 21L-12 32L19 26L26 11L17 48L-9 58Z','#27050d');
        line([-11,-6,9,-14,18,-7],'#ffe2bb',4);
        line([-9,3,7,-4,18,0],'#520816',2)
      });
      path('M-119 26L-57 45L-11 38L39 49L81 29L99 74L22 111L-75 87Z','#130510','#700e26',4);
      path('M-101 82Q-50 37 19 23L61 33L48 74L8 78L-19 99L-79 111Z','#bd2228',ink,5);
      path('M-96 84L-3 31L24 36L-19 65L-60 92ZM23 69L-1 67L27 56L42 34L56 42L49 66Z','#430a1e');
    }
    return function impact(b,t){
      const {at,c,fill,halo,line,spot,path}=b;
      const k=ease((t-.05)/.21),dt=t-.235,blast=ease(dt/.31),gone=smooth((dt-.36)/.39);
      const v=.23+.64*k+.64*blast;
      fill(-d.w,-d.h,d.w*2,d.h*2,'#0e010a');
      halo(0,0,480,'#ff0032',k*(1-gone));halo(0,0,458,'#ffddd0',pulse(dt,.018,.051));
      at(0,0,-.11,1,1,()=>streaks(b,211*d.q,t*1.14,30,492,312,'#ff334c9c',1.8));
      at(82*(1-k),151*(1-k),-.56+.18*k,v,v,()=>fist(b),1-gone);
      const n=d.q<.67?8:bolts.length;
      at(-24,17,-.14+.27*blast,blast*1.22,blast*1.22,()=>{
        c.lineJoin='miter';c.miterLimit=3;
        for(const [color,w] of [['#fb001c4a',22],['#ff0e35',11],['#ff6752',8],['#040209',6.6]]){
          c.strokeStyle=color;
          for(let i=0;i<n;i++){
            const size=(i%3?.62:1.16)*(1-.9*gone),bolt=bolts[(i*7)%11];
            c.lineWidth=w*size;c.stroke(bolt.stroke);
            c.lineWidth=w*size*.29;c.stroke(bolt.forks);
          }
        }
        for(let i=0;i<12;i++){
          at(0,0,TAU*i/12+dt*sin(i)*.45,1,.46+rand(i)*.8,()=>{
            const l=109+182*rand(i+8);
            path('M17 7Q48 -8 '+l+' -25L109 -9L143 -5L68 -3Z',ink,'#fd1337',1.8);
          });
        }
        for(let i=0;i<172*d.q;i++){
          const a=i*2.39,r=34+rand(i+8)*395;
          spot(r*cos(a),r*sin(a),1+rand(i+11)**3*6,i%2?ink:'#ff2525')
        }
        for(let i=0;i<27;i++){
          const a=i*2.4,r=113+rand(i)*247;
          line([r*cos(a),r*sin(a),r*1.36*cos(a),r*1.36*sin(a)],ink,5)
        }
      },1-gone);
      for(let i=0;i<71*d.q;i++){
        const f=clip(dt*(1.12+rand(i))),a=i*2.39,l=94+460*rand(i);
        const x=-29+f*l*cos(a),y=f*l*sin(a)-44+f*f*147;
        at(x,y,i+f*10,1,1,()=>path('M0 0L-6 14L-4 -1L4 -11Z',i%3?ink:'#ff2525'),blast*(1-gone));
      }
    }
  }

  const shots={
    limitless:{paint:cosmos,title:'Unlimited Void',mark:'無量空処',length:5.35,peak:3.59,hold:3.2},
    shadows:{paint:garden,title:'Chimera Shadow Garden',mark:'嵌合暗翳庭',length:5.25,peak:3.63,hold:3.86},
    projection:{paint:palace,title:'Time Cell Moon Palace',mark:'時胞月宮殿',length:5.55,peak:3.54,hold:2.26},
    flash:{paint:blackFlash,title:'Black Flash',mark:'黒閃',length:1.02,peak:.235,hold:.41}
  };
  const views=new WeakMap(),playing=new WeakMap();
  function screen(canvas,config,done,opts){
    if(!canvas||!canvas.getContext){done?.();return}
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const context=canvas.getContext('2d');
    if(!context||document.hidden){done?.();return}
    playing.get(canvas)?.();
    // The host allocates a fresh canvas and permits only one domain per fight.
    // Remember repeat views for this loaded life. Reloading starts fresh.
    const key=opts?.battle||BD.G||canvas,flash=config===shots.flash;
    const played=views.get(key)||new Set();
    const short=!flash&&(opts?.repeat??played.has(config));
    const still=!!reduced?.matches;
    const length=still?(flash ? .19 : .54):short?1.32:config.length;
    const density=still?1:min(2,window.devicePixelRatio||1);
    const d={q:density<1.3 ? .72 : 1,w:390,h:844};
    let frame=0,timer=0,stopped=false,start,previous,count=0,elapsed=0,render;
    function resize(){
      if(canvas.stop)return;
      const w=canvas.clientWidth||window.innerWidth||390,h=canvas.clientHeight||window.innerHeight||844;
      const ratio=min(density,sqrt(1000000*d.q/(w*h)));
      canvas.width=max(1,Math.round(w*ratio));canvas.height=max(1,Math.round(h*ratio));
      const scale=min(canvas.width/390,canvas.height/690);
      d.w=canvas.width/scale;d.h=canvas.height/scale;
      context.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
    }
    function finish(){
      if(stopped)return;
      stopped=true;clearTimeout(timer);cancelAnimationFrame(frame);
      canvas.removeEventListener('click',skip);window.removeEventListener('keydown',escape);
      document.removeEventListener('visibilitychange',hide);window.removeEventListener('resize',resize);
      reduced?.removeEventListener?.('change',finish);playing.delete(canvas);
      d.cells=null;render=null;
      // The game's pointer handler has already advanced the turn on a skip.
      if(canvas.stop)return;
      context.save();context.setTransform(1,0,0,1,0,0);
      context.clearRect(0,0,canvas.width,canvas.height);context.restore();
      done?.();
    }
    function skip(e){e.stopPropagation();finish()}
    function escape(e){if(e.key==='Escape')finish()}
    function hide(){if(document.hidden)finish()}
    const b=brush(context);
    function draw(now){
      if(stopped)return;
      if(canvas.stop)return finish();
      if(start===undefined)start=previous=now;
      const elapsedSeconds=(now-start)/1000;
      if(elapsedSeconds>=length)return finish();
      if(count<12){elapsed+=now-previous;count++}
      if(count===12){
        if(elapsed>281&&d.q>.49){d.q=d.q===1 ? .71 : .48;resize()}
        count=0;elapsed=0;
      }
      previous=now;
      // A repeat cuts to the impact. A reduced-motion view is a single still.
      const t=still?config.hold:short?config.peak-.48+elapsedSeconds:elapsedSeconds;
      const j=still?0:flash?15:4;
      const dx=t-config.peak,shake=dx<0?0:j*exp(-dx*7);
      const drift=flash?1.08:1.025;
      try{
        b.fill(-d.w,-d.h,d.w*2,d.h*2,ink);
        b.at(shake*sin(dx*118),shake*cos(dx*93),0,drift,drift,()=>render(b,t));
        if(!flash)title(b,config.title,config.mark,still?1.6:t,d,short);
        if(still){timer=setTimeout(finish,length*1000);return}
        const fade=1-smooth((length-elapsedSeconds)/(flash ? .17 : short ? .19 : .36));
        if(fade>0)b.at(0,0,0,1,1,()=>b.fill(-d.w,-d.h,d.w*2,d.h*2,ink),fade);
      }catch(err){
        console.error('Domain playback',err);finish();return;
      }
      frame=requestAnimationFrame(draw);
    }
    playing.set(canvas,finish);
    if(canvas.parentElement?.id!=='over')canvas.addEventListener('click',skip);
    window.addEventListener('keydown',escape);
    window.addEventListener('resize',resize);document.addEventListener('visibilitychange',hide);
    reduced?.addEventListener?.('change',finish);
    try{
      resize();render=config.paint(d);
      if(!still&&!flash){played.add(config);views.set(key,played)}
      if(!still)timer=setTimeout(finish,length*1000+1200);
      frame=requestAnimationFrame(draw);
    }catch(err){console.error('Domain setup',err);finish()}
    return finish;
  }
  BD.DOMAINS=BD.DOMAINS||{};
  for(const id of ['limitless','shadows','projection']){
    BD.DOMAINS[id]=function(canvas,done){return screen(canvas,shots[id],done,arguments[2])};
  }
  // ui.js loads after this script and installs a temporary Black Flash.
  function installFlash(){
    BD.BLACKFLASH=function(canvas,done){return screen(canvas,shots.flash,done)};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installFlash,{once:true});
  else installFlash();
})(window.BD=window.BD||{});
