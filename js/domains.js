/* Blood Domain: domain expansions. For Codex: BD.DOMAINS[techniqueId]=function(canvas,done){...}; call done() once at the end.
   A tap on the screen skips, the game takes care of that: it sets canvas.stop=true, and then the function should draw nothing more.
   What's here are placeholders: every technique has its own shape, and the kanji of the domain. */
(function(){
var BD=window.BD,TAU=Math.PI*2;
var LOOK={limitless:['#dff6ff','rings'],shadows:['#3b4c66','drops'],projection:['#ffd36b','grid'],blood:['#ff2038','threads'],speech:['#ffffff','rings'],straw:['#d9a066','nails'],spirit:['#8d5bd6','drops'],boogie:['#ff8bb0','grid'],ratio:['#f2c14e','lines'],iron:['#ff7a33','nails'],water:['#3fa9d6','waves'],none:['#eee3d6','lines']};
var SHAPE={
 rings:function(g,w,h,t){for(var i=0;i<26;i++){var r=((i/26+t*.5)%1);g.globalAlpha=r;g.lineWidth=1+r*7;g.beginPath();g.arc(w/2,h/2,Math.pow(r,2)*h*.8,0,TAU);g.stroke();}},
 drops:function(g,w,h,t){for(var i=0;i<46;i++){var x=(i*97.3)%w,y=h-((t*(.5+i%5*.16)+i*.137)%1)*h*1.1;g.globalAlpha=.75;g.beginPath();g.ellipse(x,y,10+i%7*7,(20+i%5*12),0,0,TAU);g.fill();}},
 grid:function(g,w,h,t){for(var i=0;i<24;i++){var a=(t*24|0)===i%24;g.globalAlpha=a?1:.28;var c=i%4,r=i/4|0;g.strokeRect(w*(.06+c*.225),h*(.05+r*.152),w*.2,h*.13);if((t*48|0)%24>=i)g.fillRect(w*(.08+c*.225),h*(.06+r*.152),w*.16*t,h*.11);}},
 threads:function(g,w,h,t){g.lineWidth=2.5;for(var i=0;i<44;i++){g.globalAlpha=.8;g.beginPath();g.moveTo((i*61)%w,0);g.lineTo((i*61)%w+((i*137)%w-(i*61)%w)*Math.min(1,t*2),h*Math.min(1,t*2.2-(i%9)*.06));g.stroke();}},
 nails:function(g,w,h,t){for(var i=0;i<40;i++){var x=(i*83)%w,y=(i*149)%h,k=Math.max(0,Math.min(1,t*3-i*.05));if(!k)continue;g.globalAlpha=k;g.save();g.translate(x,y-(1-k)*h*.5);g.rotate((i%7-3)*.12);g.fillRect(-3,-46,6,60);g.fillRect(-11,-50,22,7);g.restore();}},
 lines:function(g,w,h,t){g.lineWidth=3;for(var i=0;i<30;i++){var y=h*i/29,k=Math.min(1,Math.max(0,t*2.6-i*.03));g.globalAlpha=.8;g.beginPath();g.moveTo(0,y);g.lineTo(w*.7*k,y);g.stroke();g.beginPath();g.moveTo(w*.7,y-9);g.lineTo(w*.7,y+9);g.stroke();}},
 waves:function(g,w,h,t){for(var i=0;i<12;i++){g.globalAlpha=.16+i*.03;g.beginPath();g.moveTo(0,h);for(var x=0;x<=w;x+=12)g.lineTo(x,h-(h*1.2*Math.min(1,t*1.7))+i*h*.09+Math.sin(x/60+t*9+i)*14);g.lineTo(w,h);g.fill();}}};
BD.DOMAINS={};
/* the awakening. For Codex: BD.AWAKENING=function(canvas,done,o){...} o={tech,rare,six}. The lamps of a town go out from the middle, everything opens its eyes and looks at you, then your technique's there. */
BD.AWAKENING=function(cv,done,o){var L=LOOK[o.tech],T=BD.TECHS[o.tech],g=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,t0=performance.now(),big=o.six?3:o.rare?2:o.tech==='none'?0:1,calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches,len=calm?1400:[4200,5200,6200,7200][big],W=[],Y=[],i,x,y,s=7;function r(){s=(s*16807)%2147483647;return s/2147483647;}
  cv.width=w*d;cv.height=h*d;g.scale(d,d);var B=[];for(x=-10;x<w;){var bw=34+r()*46,bh=h*(.2+r()*.42);B.push([x,h-bh,bw,bh]);for(y=h-bh+14;y<h-10;y+=19)for(i=x+8;i<x+bw-9;i+=14)if(r()<.62)W.push([i,y,Math.hypot(i-w/2,y-h*.78)]);x+=bw+3;}
  for(i=0;i<[0,26,60,120][big];i++)Y.push([r()*w,r()*h*.95,4+r()*(9+big*4),r()*.5]);var far=Math.hypot(w,h);
  function f(n){if(cv.stop)return;var t=Math.min(1,(n-t0)/len);if(calm)t=Math.max(t,.8);g.globalAlpha=1;g.fillStyle='#14040a';g.fillRect(0,0,w,h);g.fillStyle='#a3121f';g.beginPath();g.arc(w*.7,h*.2,w*.13,0,TAU);g.fill();g.fillStyle='#070103';B.forEach(function(b){g.fillRect(b[0],b[1],b[2],b[3]);});
    var out=big?Math.max(0,(t-.12)/.3)*far:0;W.forEach(function(q){if(q[2]<out)return;g.globalAlpha=q[2]<out+40?.4:1;g.fillStyle='#f0b46a';g.fillRect(q[0],q[1],7,9);});g.globalAlpha=1;
    if(big&&t>.12&&t<.5){g.strokeStyle=L[0];g.lineWidth=3;g.beginPath();g.arc(w/2,h*.78,out,0,TAU);g.stroke();}
    Y.forEach(function(q){var k=Math.max(0,Math.min(1,(t-.36-q[3]*.3)*12));if(!k)return;var a=Math.atan2(h*.78-q[1],w/2-q[0]);g.fillStyle='#eee3d6';g.beginPath();g.ellipse(q[0],q[1],q[2],q[2]*.72*k,0,0,TAU);g.fill();g.fillStyle=o.six?'#2f9fd0':'#a3121f';g.beginPath();g.arc(q[0]+Math.cos(a)*q[2]*.4,q[1]+Math.sin(a)*q[2]*.3,q[2]*.34*k,0,TAU);g.fill();});
    /* you, very small, in the middle of it */
    g.fillStyle='#eee3d6';g.beginPath();g.arc(w/2,h*.78-15,5,0,TAU);g.fill();g.fillRect(w/2-4,h*.78-10,8,15);
    if(t>.62){var k=Math.min(1,(t-.62)*7);g.globalAlpha=k*.94;g.fillStyle='#14040a';g.beginPath();g.arc(w/2,h*.78,k*far,0,TAU);g.fill();g.globalAlpha=k;var N=T.k.length,z=Math.min(w*.42,h*.7/N);g.font=z*(1.5-k*.5)+'px Yuji';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle=L[0];g.fillStyle='#e0263a';for(i=0;i<N;i++){y=h/2+(i-(N-1)/2)*z*1.03;g.globalAlpha=k*.35;g.strokeText(T.k[i],w/2,y);g.globalAlpha=k;g.fillText(T.k[i],w/2,y);}}
    if(t<1)requestAnimationFrame(f);else done();}
  requestAnimationFrame(f);};
Object.keys(LOOK).forEach(function(id){BD.DOMAINS[id]=function(cv,done){var L=LOOK[id],g=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,t0=performance.now(),D=BD.TECHS[id].dom;cv.width=w*d;cv.height=h*d;g.scale(d,d);
  function f(now){if(cv.stop)return;var t=Math.min(1,(now-t0)/3200),i;g.globalAlpha=1;g.fillStyle='#0c0204';g.fillRect(0,0,w,h);g.save();g.beginPath();g.arc(w/2,h/2,Math.min(1,t*5)*h,0,TAU);g.clip();g.fillStyle='#26060c';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=L[0];SHAPE[L[1]](g,w,h,t);g.restore();
    if(t>.18){g.globalAlpha=Math.min(1,(t-.18)*6);var n=D.k.length,s=Math.min(w*.4,h*.74/n);g.font=s+'px Yuji';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='#0c0204';g.fillStyle='#e0263a';for(i=0;i<n;i++){var y=h/2+(i-(n-1)/2)*s*1.02;g.strokeText(D.k[i],w/2,y);g.fillText(D.k[i],w/2,y);}}
    if(t<1)requestAnimationFrame(f);else done();}
  requestAnimationFrame(f);};});
})();
