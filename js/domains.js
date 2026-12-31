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
Object.keys(LOOK).forEach(function(id){BD.DOMAINS[id]=function(cv,done){var L=LOOK[id],g=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,t0=performance.now(),D=BD.TECHS[id].dom;cv.width=w*d;cv.height=h*d;g.scale(d,d);
  function f(now){if(cv.stop)return;var t=Math.min(1,(now-t0)/3200),i;g.globalAlpha=1;g.fillStyle='#0c0204';g.fillRect(0,0,w,h);g.save();g.beginPath();g.arc(w/2,h/2,Math.min(1,t*5)*h,0,TAU);g.clip();g.fillStyle='#26060c';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=L[0];SHAPE[L[1]](g,w,h,t);g.restore();
    if(t>.18){g.globalAlpha=Math.min(1,(t-.18)*6);var n=D.k.length,s=Math.min(w*.4,h*.74/n);g.font=s+'px Yuji';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='#0c0204';g.fillStyle='#e0263a';for(i=0;i<n;i++){var y=h/2+(i-(n-1)/2)*s*1.02;g.strokeText(D.k[i],w/2,y);g.fillText(D.k[i],w/2,y);}}
    if(t<1)requestAnimationFrame(f);else done();}
  requestAnimationFrame(f);};});
})();
