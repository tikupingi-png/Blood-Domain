// Art boards only. These draw static 390 x 844 proposals and have no game dependencies.
function board(c,theme,screen) {
  const B=theme==='votive',P=Math.PI,T=2*P,{sin,cos,abs}=Math;
  const r=n=>{const x=sin(n*98.72+61.34)*17833.41;return x-Math.floor(x)};
  const red=B?'#ea5151':'#ff343c',white=B?'#ffebcc':'#fff9ee',muted=B?'#c5a897':'#c3b4b1',
    gold=B?'#edbd7c':'#ffcf85',black=B?'#10080b':'#0c090e',dark=B?'#260e12':'#1c151c',cool=B?'#dbb378':'#a7cafd';
  const narrow="'Nimbus Sans Narrow','Liberation Sans Narrow',sans-serif", serif="'C059','Liberation Serif',serif",sans="'Liberation Sans',Arial,sans-serif",jp="'Noto Serif CJK JP',serif";
  function at(x,y,angle,f,s=1,h=s,alpha=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,h);c.globalAlpha*=alpha;f();c.restore()}
  function paint(g,...cols){cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
  const grad=(x,y,X,Y,...a)=>paint(c.createLinearGradient(x,y,X,Y),...a);
  function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
  function path(d,f,e,w=1){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(e){c.lineWidth=w;c.strokeStyle=e;c.stroke(p)}}
  function line(x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
  function circle(x,y,s,f,e,w=1){c.beginPath();c.arc(x,y,s,0,T);if(f){c.fillStyle=f;c.fill()}if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke()}}
  function glow(x,y,r,f){let g=paint(c.createRadialGradient(x,y,0,x,y,r),f,f+'00');rect(x-r,y-r,2*r,2*r,g)}
  function label(txt,x,y,h,f=white,weight=600,align='left',font=sans,spacing=0,max=390){
    c.font=weight+' '+h+'px '+font;c.textAlign=align;c.textBaseline='alphabetic';c.letterSpacing=spacing+'px';
    c.fillStyle=f;c.fillText(txt,x,y,max);c.letterSpacing='0px';
  }
  function cap(t,x,y,size=10,f=muted,a='left',space=1.5){label(t.toUpperCase(),x,y,size,f,700,a,sans,space)}
  function title(t,x,y,size=29,col=white,align='left',limit=350){
    if(B)label(t,x,y,size,col,700,align,serif,-.8,limit);
    else at(x,y,0,()=>{c.transform(1,0,-.12,1,0,0);label(t.toUpperCase(),0,0,size,col,900,align,narrow,-.35,limit)});
  }
  function stamp(txt,x,y,f=red){
    at(x,y,.072,()=>{
      path('M-9 -17L9 -16L8 16L-9 17Z',f);[...txt].forEach((ch,i)=>label(ch,0,-2+i*14,13,'#fff0cc',900,'center',jp));
      for(let j=0;j<20;j++)rect(-8+r(j)*16,-16+r(47+j)*32,1,1,'#2b090d7d');
    })
  }
  function ink(x,y,w,h,f,angle=0){
    at(x,y,angle,()=>{
      path('M0 4 L22 2 L'+w+' 0 l-7 '+(h*.57)+' 3 2 -13 '+(h*.34)+' L-5 '+h+' 2 '+(h*.5)+'Z',f);
      for(let i=0;i<50;i++){
        const l=r(i*13)*h,q=i%2;
        line(q?w-30:23,l,q?w-13+19*r(i):12-25*r(i),l-3*r(i+12),f,.3+1.6*r(i+68));
      }
      for(let i=0;i<22;i++)circle((i%2?w-10:0)+r(i+8)*24-12,r(i+119)*(h+5),1.2*r(i),f)
    })
  }
  function band(x,y,w,h,f,border,cut=9){
    at(x,y,0,()=>path('M'+cut+' 0H'+w+'L'+(w-cut)+' '+h+'H0Z',f,border,1))
  }
  function diamond(x,y,q,col,fill){at(x,y,P/4,()=>{if(fill)rect(-q,-q,2*q,2*q,fill);c.strokeStyle=col;c.lineWidth=1;c.strokeRect(-q,-q,2*q,2*q)})}
  const icons={
    life:'M0 -12C-6 -3 -12 1 -7 8Q0 15 7 8C12 1 5 -4 0 -12ZM-1 7Q-5 5 -4 2',
    book:'M-10 -9H-3Q0 -9 0 -6Q0 -9 4 -9H10V8H4Q0 8 0 11Q0 8 -4 8H-10ZM0 -6V11M4 -5H7M-7 -5H-4',
    tree:'M0 -12L5 -7 0 -2 -5 -7ZM0 -2V2L-7 6M0 2L7 6M-7 3L-3 7 -7 11 -11 7ZM7 3L11 7 7 11 3 7Z',
    map:'M-11 -7L-4 -10 4 -7 11 -10V7L4 10 -4 7 -11 10ZM-4 -10V7M4 -7V10',
    clan:'M0 -11Q6 -4 3 0L0 4 -3 0Q-6 -4 0 -11ZM0 5Q-10 5 -11 -4Q-4 -3 0 5Q3 -3 11 -4Q11 4 0 5ZM-7 9Q0 5 7 9',
    right:'M-8 0H8M1 -6L8 0 1 6',back:'M9 0H-9M-2 -7L-9 0 -2 7',
    menu:'M-10 -6H11M-11 0H9M-6 6H11',close:'M-7 -7L7 7M7 -7L-7 7',
    guard:'M0 -11L9 -7Q9 6 0 11Q-9 6 -9 -7ZM0 -6V6M-5 -3L0 -5 5 -3',
    blade:'M-9 10L-5 5M-9 2L-2 9M-5 3L5 -9 11 -11 9 -5 -2 5Z',
    flash:'M1 -12L-9 1 -1 0 -5 12 10 -4 2 -2 6 -11Z',
    bind:'M-9 -3Q-7 -12 0 -6L5 0Q10 7 3 10L-4 3Q-9 -4 -3 -9M-10 4L-1 -5Q7 -12 10 -4L4 3Q-4 11 -9 6',
    eye:'M-12 0Q0 -14 12 0Q0 14 -12 0ZM-4 0A4 4 0 1 1 4 0A4 4 0 1 1 -4 0',
    lock:'M-6 -1H6V10H-6ZM-4 -1V-6A4 4 0 0 1 4 -6V-1M0 3V6',
    heart:'M0 10L-10 -1Q-13 -12 -3 -9L0 -6 3 -9Q13 -12 10 -1Z',
    bolt:'M0 -11V4L5 0M-6 -5L-9 0 -6 7 0 10 7 6 9 -3 6 -1',
    charge:'M-10 0Q-5 -11 0 -10Q10 -8 9 -2Q8 6 -2 6Q-8 5 -5 -2Q-2 -6 2 -2L0 1M-10 5Q-4 14 6 8',
    wait:'M-9 -10H9M-9 10H9M-6 -10Q-6 -3 0 0Q-6 4 -6 10M6 -10Q6 -3 0 0Q6 4 6 10M-4 -6H4M-5 8L0 5 5 8',
    plus:'M0 -9V9M-9 0H9',check:'M-8 0L-2 6 9 -6',
    cut:'M-11 6Q-10 -4 7 -11Q-6 -1 -11 6ZM-6 10Q-3 0 11 -5Q0 3 -6 10Z',
    arrows:'M-9 6L0 -3 9 6M-9 -1L0 -10 9 -1',
    pierce:'M-12 8L3 -5 -8 1 11 -11 5 -1 1 3 4 -3ZM-5 9L11 -5',
    fists:'M-8 7L-11 -3 -8 -7 -6 -3 -7 -9 -3 -10 -1 -4 -1 -11 3 -11 4 -4 6 -9 10 -7 8 4 3 10 -6 9ZM-9 0L1 -2 0 2 -4 4',
    pin:'M0 11Q-13 -3 -7 -8Q0 -15 7 -8Q13 -3 0 11ZM-3 -4A3 3 0 1 1 3 -4A3 3 0 1 1 -3 -4'
  };
  function icon(id,x,y,q=1,col=white,w=1.7){at(x,y,0,()=>{c.lineJoin='round';c.lineCap='round';path(icons[id],null,col,w)},q)}
  function seal(x,y,R,col){
    at(x,y,0,()=>{
      for(let i=0;i<3;i++)circle(0,0,83+i*6,null,col,i===1?2:.8);
      for(let j=0;j<8;j++)at(0,0,j*T/8,()=>{
        path('M0 -78Q18 -49 5 -21L0 -3L-7 -18Q-19 -41 0 -78ZM-12 -54L0 -62L12 -54M0 -78V-14',null,col,1);
        path('M0 -52Q12 -33 0 -7Q-12 -33 0 -52',col);
        diamond(0,-89,4,col,col);label('霊封結呪縛禁術印'[j],23,-55,13,col,700,'center',jp);
      });
      circle(0,0,12,black,col,2);circle(0,0,6,col);
    },R/100)
  }
  function sky(y,h){
    at(0,y,0,()=>{
      rect(0,0,390,h,grad(0,0,0,h,'#390915','#a41222','#f13038','#46040e'));
      const cx=283,cy=h*.39,R=h*.333;
      circle(cx,cy,R,'#ffb08b');
      for(let i=0;i<46;i++){
        const x=390*r(i+24),yy=r(i)*h*.72;
        line(x,yy,x-135*r(110+i),yy+6,'#5610224d',1+6*r(i+4));
      }
      for(let z=0;z<3;z++)for(let j=0;j<28;j++){
        const x=j*16-27,w=9+r(j+21)*31,top=h*(.34+z*.13+r(j+z*28)*.34);
        const col=['#7b1020','#420d1b','#170c15'][z];
        rect(x,top,w,h-top,col);rect(x+3,top-5,w/3,6,col);
        line(x+6,top,x+6,top-18*r(j+29),col,1);
        for(let l=0;l<9;l++)for(let k=0;k<4;k++)if(r(l*j+51*k+z)>.58)rect(x+2+k*5,top+6+6*l,2.4,1.3,'#fd4341a3');
      }
      at(271,h*.933,0,()=>{
        const f='#290c15';
        path('M-39 0Q-7 -47 -3 -130L-1 -182L3 -130Q8 -40 38 0L26 0Q0 -54 -26 0Z',f);
        for(let i=0;i<11;i++){let b=2+(i/10)**2*26;line(b,-130+i*12,-b,-118+i*12,'#ff7755',1)}
        for(const [w,t] of [[11,-103],[24,-66],[6,-146]]){
          rect(-w/2,t,w,8,f);rect(-w/2,t+3,w,1,'#fd7448')
        }
        circle(-1,-182,2,white);
      },h/196);
      for(let j=0;j<5;j++)at(0,j*7,0,()=>path('M-11 -29Q140 147 406 1',null,'#1b080e',j===3?2:.8));
      for(let j=0;j<4;j++)at(0,j*8,0,()=>path('M148 -4Q295 102 407 105',null,'#2b0811',j===0?2:1));
      at(351,0,.07,()=>{
        rect(-3,12,7,h,'#14080e');
        for(let j=0;j<3;j++){
          rect(-28,34+j*14,57,3,black);
          for(let k=0;k<4;k++)rect(-23+k*15,29+j*14,4,8,black)
        }
        rect(-16,77,13,35,black);
        path('M-28 35Q-57 71 -11 103M16 45Q39 65 3 115',null,black,1.5);
      });
      rect(0,0,390,h,grad(0,0,0,h,'#09040621','#05030500','#0c090e'));
      for(let i=0;i<78;i++)rect(390*r(i+431),h*r(i+196),r(i)*3,.8,'#ffac8155');
    })
  }
  function talisman(x,y,w,rot){
    at(x,y,rot,()=>{
      rect(-22,3,44,133,'#0e0408ab');
      rect(-20,0,40,130,grad(-20,0,20,115,'#a96239','#ffe8b1','#c0854c'));
      rect(-18,3,36,124,'#571214');rect(-17,4,34,122,'#f1c788');
      for(let j=0;j<4;j++)label('封印呪符'[j],0,46+18*j,18,'#310909',900,'center',jp);
      for(let i=0;i<78;i++)rect(-19+r(i)*38,126*r(i+382),1,.8,'#5d180640');
      path('M-12 32L0 22L12 32M-7 32L0 10L7 32M-13 104L13 104L-10 115L0 98L7 121M-14 40V100M14 39V101',null,'#882028',1);
      circle(0,8,2.5,black);circle(0,114,10,null,'#ae1620',1.8);
    },w/40);
  }
  function cord(d){
    path(d,null,'#1c080b',6);path(d,null,'#9b2518',4);path(d,null,'#ee5030',1.5);
    c.setLineDash([.8,3]);path(d,null,'#ffc07c99',4);c.setLineDash([])
  }
  function shrine(cy){
    glow(195,cy,232,'#8e1018');circle(195,cy,102,grad(0,cy-100,0,cy+100,'#d12526','#740814','#280810'));
    for(let i=0;i<68;i++){
      const y=cy+184*r(i)-92,w=Math.sqrt(102**2-(cy-y)**2);
      line(195-w,y,195-w+r(100+i)*w*2,y+2,'#17040839',r(i+12)*3);
    }
    seal(195,cy,99,'#fc995976');
    for(let j=0;j<120;j++){
      const u=T*j/120;line(195+106*cos(u),cy+106*sin(u),195+110*cos(u),cy+110*sin(u),'#feba7866',j%3===0?1.4:.55)
    }
    for(const z of [-1,1])at(195,cy,0,()=>{
      path('M-55 -173Q-69 -62 -209 -34M-69 -175Q-78 -85 -211 -60M-165 -173Q-154 -93 -221 4',null,'#27060b',7);
      cord('M-231 -108Q-105 -65 0 -43');cord('M-255 -99Q-154 -1 -48 -42L1 -43');
      for(let j=0;j<2;j++)at(-167+57*j,-82+17*j,.035,()=>path('M0 0L-15 17L-8 20L-18 32L-8 35L-16 46L4 29L-5 25L6 15L1 12L9 1Z','#f3ab72'));
      for(let j=0;j<60;j++){
        const a=r(j+17)*2.8+1.47,b=99+58*r(j+3);
        at(117+b*cos(a),-20+b*sin(a),j,()=>path('M-5 0Q-1 -4 5 0Q1 3 -5 0',j%2?'#98221d':'#ed5537'));
      }
    },z,1);
    talisman(192,cy-53,28,.46);talisman(198,cy-53,28,-.45);talisman(195,cy-55,38,.079);
    at(195,cy-56,0,()=>{
      cord('M-5 -43Q-15 -13 0 0C48 25 41 -24 7 -5L-5 6C-38 25 -45 -22 -12 -9L10 6Q26 26 20 57');
      cord('M5 -49C27 26 -18 3 -17 32Q-16 54 -38 67');
      diamond(0,0,6,gold,'#a41212');circle(0,0,2.6,gold);
    });
  }
  function classroom(y,h){
    at(0,y,0,()=>{
      rect(0,0,390,h,grad(0,0,372,0,'#1a0a13','#6e101d','#f13337'));
      const F='#240b14';
      for(let i=0;i<8;i++){
        const x=171+i*33,top=-5-i*3;
        rect(x,top,29,h*.57-top,grad(x,0,x,h*.6,'#b11129','#fa573a','#ffc58d'));
        rect(x+14,top,1.3,h*.57-top,F);rect(x,h*.22,30,2,F);
        for(let l=0;l<5;l++){const z=x+l*6;rect(z,h*.55-r(i*5+l)*15,6,17,'#602028')}
      }
      rect(0,h*.53,390,5,'#2a0a13');
      for(let i=0;i<12;i++){
        const x=r(i+26)*450;line(190,h*.52,x*1.6-109,h,'#fa725e4c',1);
      }
      for(let j=0;j<4;j++)for(let i=0;i<5;i++){
        at(239+(i-2)*(42+j*18)+j*10,(.51+j*.128)*h,-.025,()=>{
          path('M-27 4L-24 40M21 5L19 37M-21 -10L-15 34M10 -12L7 34',null,F,2);
          path('M-28 3L-9 -6H30L26 9L-25 12Z',F);
          path('M-28 2L-10 -6H29L25 1Z','#f69b6b');
          path('M-15 18V-14L14 -15V17M-15 -8H14',null,F,2);
          rect(-16,-16,31,9,F);line(-16,-16,13,-17,'#f5a777',1);
        },.45+j*.24)
      }
      rect(0,0,390,h,grad(0,0,358,0,'#150910','#1a0911bd','#12071013'));
    })
  }
  // An original, many-jointed classroom curse. No character portraits.
  function curse(x,y,s){
    at(x,y,-.10,()=>{
      const f='#100914';
      for(let k=0;k<55;k++){
        const j=r(k)*T,b=49+104*r(282+k);
        line(60*cos(j),60*sin(j),b*cos(j),b*sin(j),'#0a0409',1+4*r(77+k));
        circle((b+11)*cos(j),(b+11)*sin(j),.6+r(k+33)*2.3,'#0b0205')
      }
      for(let z of [-1,1])at(0,0,0,()=>{
        path('M-31 -25C-85 -113 -145 -33 -156 -126Q-141 -71 -112 -80L-124 -100Q-58 -94 -21 -52C-74 -146 -128 -74 -91 -187C-106 -102 -24 -133 9 -67ZM-12 35C-107 134 -139 47 -202 142Q-185 90 -133 80Q-190 76 -213 94Q-185 37 -118 42L-184 23L-107 14L-134 -14L-50 9Z',f,'#9b1424',1);
        path('M-45 -43Q-69 -69 -127 -78L-88 -77Q-64 -78 -40 -54M-73 28L-129 66L-49 37L-120 40M-8 -50Q-14 -89 -67 -108Q-40 -87 -39 -57','#752135');
        path('M-7 15Q-73 -43 -134 7L-180 62L-127 28Q-79 7 -54 64L-18 116Z',f,'#430f1e',1);
        for(let i=0;i<4;i++)at(-116+i*7,19-i*5,.17*i,()=>{
          path('M0 -13Q-88 -22 -105 20L-90 68L-94 24L-59 8L12 31Z',f,'#752031',1);
          path('M-88 5L-50 -7L9 0L-43 -3Z','#903449')
        },1-i*.1)
      },z,1);
      path('M-76 -25Q-65 -101 5 -87Q66 -94 71 -47L84 -35L54 56L21 99L-30 90L-64 46Z',f);
      path('M-62 -15Q-49 -66 -11 -61L35 -71Q73 -41 60 -27Q37 -75 1 -40L-27 -57L-42 -15Z','#501426');
      path('M-49 13Q-3 36 53 6L20 72Q-9 114 -31 60Z','#460d21','#f34334',2);
      for(let i=-5;i<=5;i++){
        const h=14+r(i+61)*17;
        at(8*i,23-i*i*.43,.08*i,()=>path('M-4 -1H4L1 '+h+'Z',i%2?'#fff2bf':'#be925b'));
        at(5*i,82-i*i*1.28,-.13*i,()=>path('M-3 0H3L0 -'+h+'Z','#f2bf87'))
      }
      glow(1,-21,68,'#ed1f20');
      path('M-61 -20Q-11 -64 59 -34Q33 1 4 2Q-34 2 -61 -20Z','#ffc489','#6d131c',4);
      circle(2,-23,23,'#e63320',f,2);circle(2,-23,17,'#ffd267',f,2);
      for(let i=0;i<38;i++)at(2,-23,i*T/38,()=>line(0,16,0,8+5*r(i),'#a83413',1));
      path('M1 -43Q-11 -31 3 -3Q14 -21 1 -43Z',black);circle(9,-30,3.8,white);
      path('M-54 -3Q-6 28 54 -11L31 8L3 15L-28 8Z','#aa3034');
      for(let z of [-1,1])at(0,0,0,()=>{
        for(let i=0;i<3;i++)at(35+i*8,-48-i*6,.19,()=>path('M-7 0Q0 -7 7 0Q0 6 -7 0','#e77446'),.83);
        path('M40 43Q72 -6 80 -2Q74 27 61 39L64 25L40 50','#792734');
      },z,1);
    },s)
  }
  function header(text){
    if(B){
      label(text,195,36,18,white,700,'center',serif,2);icon('menu',355,30,.8,white);
      if(screen==='life')seal(33,30,14,gold);else icon('back',33,30,.83,white);
      line(20,54,370,54,'#98634c77');diamond(195,54,2,gold,'#8b1921');
    }else{
      if(screen==='life'){
        ink(19,15,32,28,'#cc0b21',-.06);
        label('術',34,37,21,white,900,'center',jp);
        title('BLOOD DOMAIN',59,40,26);
      }else{icon('back',30,30,.9,white);title(text,55,40,26)}
      icon('menu',357,30,.88,white);
      line(18,55,372,55,'#eed0cc42')
    }
  }
  function nav(active){
    rect(0,770,390,74,'#110c11');line(0,770,390,770,B?'#86563d':'#482028');
    ['life','book','tree','map','clan'].forEach((id,j)=>{
      let x=39+j*78,f=active===id?(B?gold:red):'#b6a8a4';
      if(active===id){
        rect(x-35,771,70,72,grad(0,770,0,841,'#ad0f244f','#50051300'));
        if(B)diamond(x,770,3,gold,gold);else rect(x-26,769,52,2,red)
      }
      icon(id,x,795,.89,f);
      label(['Life','Quests','Skills','Map','Clan'][j],x,822,12,f,600,'center')
    })
  }
  function meter(x,y,w,h,part,f,bg='#513239'){
    if(B){rect(x,y,w,h,bg);rect(x,y,w*part,h,f);diamond(x+w*part,y+h/2,2.7,f,f)}
    else{band(x,y,w,h,bg,null,3);band(x,y,w*part,h,f,null,3);for(let i=1;i<10;i++)line(x+w*i/10,y,x+w*i/10-2.7,y+h,black+'a8',1)}
  }
  function stats(top){
    ['Health','Cursed energy'].forEach((n,j)=>{
      const x=20+j*183,k=j===0?.81:.72,f=j?cool:red;
      icon(j?'charge':'heart',x+6,top-4,.58,f,2.3);
      label(n,x+20,top,12,muted,600);
      label(j?'58 / 80':'81 / 100',x+166,top,13,white,700,'right');
      meter(x,top+9,166,B?4:6,k,f)
    })
  }
  function cta(y,text){
    if(B){
      path('M20 '+(y+6)+'l6 -6h338l6 6v39l-6 6h-338l-6 -6Z',grad(0,y,0,y+53,'#ac2728','#6c111c'),'#c6754c',1);
      for(let j of [27,363])diamond(j,y+25,3,gold,gold);
      label(text,195,y+33,19,white,700,'center',serif,.3);icon('right',329,y+26,.77,gold);
    }else{
      ink(23,y,348,49,'#c81325',-.005);
      title(text,194,y+33,22,white,'center');icon('right',339,y+24,.9,white,2.1)
    }
  }
  function life(){
    if(!B){
      sky(0,296);rect(0,0,390,110,grad(0,0,0,110,'#090407e0','#1b090900'));
      rect(0,55,390,246,grad(0,55,244,71,'#16060cb5','#1a071000'));
      band(19,81,172,26,'#14080ef5');cap('Week 02   /   June 2018',33,99,10.5,white,'left',1);
      title('Ren Kamo',15,219,56,white,'left',277);stamp('加茂',317,198);
      band(18,232,81,22,'#bb1023');cap('Grade 3',58,247,11,white,'center',.97);
      label('Blood Manipulation',109,248,14);
      stats(298);
      rect(19,338,352,29,'#221820');icon('pin',34,352,.63,red);
      cap('Tokyo Jujutsu High',49,356,10,white,'left',1.14);
      cap('Age 15',356,356,10,muted,'right',1);
      title('This week',18,406,24);line(132,399,370,399,'#613440');
      c.save();c.clip(new Path2D('M19 419H370V546L355 561H19Z'));classroom(419,143);c.restore();
      path('M19 419H370V546L355 561H19Z',null,'#9b3938',1);
      ink(28,432,98,19,'#b20f23');cap('Story quest',74,445,9.3,white,'center',.94);
      title('The Empty',31,486,28);title('Classroom',31,514,28);
      label('Chapter 1 of 6',32,544,13,white,500);
      icon('right',340,536,1,white);
      [['fists','Train','Improve a skill'],['book','Missions','2 available']].forEach(([id,n,s],j)=>{
        const x=19+j*181;
        rect(x,577,171,67,'#21161d');line(x,577,x+171,577,'#74404b');
        icon(id,x+23,609,1.08,red);label(n,x+48,605,16);label(s,x+48,626,12,muted,500)
      });
      cap('2 actions left',195,679,11,white,'center');
      for(const x of [108,282])band(x-8,670,16,9,red,null,4);
      cta(698,'Next week')
    }else{
      shrine(184);rect(0,0,390,84,grad(0,5,0,84,'#13090b','#15090a00'));
      cap('June 2018    ◆    Week 02',195,81,10.2,white,'center',1.33);
      rect(0,213,390,87,grad(0,213,0,300,'#12060800','#10080b'));
      title('Ren Kamo',195,313,39,white,'center');
      for(const x of [64,326]){line(x-13,302,x+13,302,'#966345');diamond(x,302,2.4,gold,gold)}
      label('Grade 3   ·   Blood Manipulation   ·   Age 15',195,338,13,gold,500,'center');
      stats(373);
      line(19,408,371,408,'#613231');
      cap('This week',19,436,11,gold);label('2 actions left',370,436,13,muted,500,'right');
      rect(19,451,352,116,grad(0,451,0,567,'#3c1116','#220e12'));
      c.save();c.clip(new Path2D('M20 452H370V566H20Z'));seal(335,501,86,'#ab524749');c.restore();
      for(const y of [451,567])line(19,y,371,y,'#b07950');
      for(const x of [19,371])line(x,451,x,567,'#986342');
      stamp('任務',42,506,'#b0181f');
      cap('Story quest   •   1 / 6',66,479,9.5,gold);
      title('The Empty Classroom',65,514,24,white,'left',266);
      label('Investigate the extra desk',66,540,13,muted,500);icon('right',342,510,.9,gold);
      for(let j=0;j<2;j++){
        const y=599+50*j;
        icon(j?'book':'fists',35,y-4,.87,gold);
        label(j?'Missions':'Training',58,y+2,18,white,600,'left',serif);
        label(j?'2 available':'Improve a skill',332,y+1,12,muted,500,'right');icon('right',355,y-3,.6,gold);
        line(20,y+21,369,y+21,'#693934')
      }
      cta(694,'Next week')
    }
    header('BLOOD DOMAIN');nav('life')
  }
  function fight(){
    const y=B?242:218;
    c.save();c.clip(new Path2D('M0 0H390V414H0Z'));
    if(!B){
      classroom(45,305);
      rect(0,0,390,185,grad(0,0,0,180,'#120911','#0c0611c9','#00000000'));
      for(let i=0;i<78;i++){
        const a=i*2.39,b=130+r(i)*78;
        line(195+cos(a)*360,y+sin(a)*360,195+b*cos(a),y+b*sin(a),'#dd001667',1+3*r(i+2));
      }
      glow(188,220,147,'#d11318');
      curse(186,y,.95);
      path('M-3 355L392 294V464H-4Z',black);
      ink(0,352,420,4,red,-.146);ink(-3,348,430,2,'#fcc1ac',-.141)
    }else{
      glow(195,222,230,'#ac1621');seal(195,249,150,'#ea6c4382');
      for(const z of [-1,1])at(195,0,0,()=>{
        cord('M-213 74Q-137 269 -107 265');talisman(-146,182,22,.24);
        talisman(-160,141,25,-.11);
      },z,1);
      curse(195,y-.5,.78);
      rect(0,274,390,155,grad(0,274,0,394,'#10080b00','#10080b'));
    }
    c.restore();
    header(B?'EXORCISM':'Exorcism');
    if(B)cap('Turn 03',195,78,10,gold,'center',1);
    if(!B){rect(288,5,102,45,'#150912');cap('Turn 03',360,34,11,white,'right')}
    title('Desk Eater',B?195:20,B?113:95,B?28:31,white,B?'center':'left');
    if(!B)cap('Grade 3 curse',369,91,10,white,'right',1.1);
    const hpY=B?130:112;
    meter(21,hpY,273,B?4:7,.65,red);label('78 / 120',367,hpY+7,14,white,700,'right');
    const iy=337;
    if(B){
      rect(20,iy,350,43,grad(20,0,370,0,'#2e0d11','#5e121a','#2e0d11'));
      for(const l of [iy,iy+43])line(20,l,370,l,'#ae653f');
    }else band(19,iy+9,351,41,'#45111a','#a52530');
    const t=B?iy+27:iy+34;
    icon('blade',44,t-6,.77,gold);label('Will use',63,t,13,muted,500);
    label('Rending Bite',116,t,14,white);label('24 DMG',341,t,14,gold,700,'right');
    title('Ren Kamo',20,420,B?22:24);cap('Grade 3',369,417,10,muted,'right');
    stats(447);
    const y0=485;
    if(B){
      line(19,483,369,483,'#835046');
      cap('Choose a technique',195,503,10,gold,'center');
    }else{
      cap('Your move',20,501,11,white);
      line(117,496,370,496,'#64303b')
    }
    const actions=[['pierce','Piercing Blood','92 damage  ·  Breaks guard','32 CE'],['cut','Slicing Exorcism','17 damage  ·  4 bleed per turn','10 CE'],['bind','Crimson Binding','10 damage  ·  65% chance to pin','12 CE']];
    actions.forEach(([id,n,info,cost],j)=>{
      const y=y0+33+65*j;
      const f=grad(19,0,369,0,j===0?'#56131e':B?'#351418':'#28171e',B?'#1a0d11':'#171217');
      if(!B)band(19,y,352,58,f,j===0?'#b32c39':'#482833');
      else{rect(20,y,350,58,f);line(20,y+57,370,y+57,'#834338')}
      if(B)diamond(50,y+29,14,'#b06a52','#2a0a13');
      else band(32,y+10,41,38,'#9e20324d');
      icon(id,51,y+29,.95,B?gold:red,2);
      label(n,83,y+24,B?17:15.5,white,700,'left',B?serif:sans);
      label(info,83,y+44,12.2,muted,500);
      label(cost,351,y+34,13,cool,700,'right')
    });
    for(let i=0;i<2;i++){
      const x=20+180*i;
      if(B){rect(x,721,169,48,'#281116');line(x,721,x+169,721,'#ab724d')}
      else band(x-1,721,171,48,'#22191f','#564148');
      icon(i?'guard':'fists',x+33,745,.88,white);
      label(i?'Guard':'Strike',x+52,742,14);label(i?'Recover 8% CE':'15 damage',x+52,759,11,muted,500)
    }
    line(20,791,369,791,B?'#623838':'#493040');icon('book',31,815,.67,muted);
    label('Battle log',51,820,13,muted,500);label('Retreat',350,820,13,muted,500,'right');icon('right',363,815,.6,muted)
  }
  function tree(){
    glow(B?181:341,194,327,B?'#660817':'#710618');
    if(B)seal(195,340,185,'#8e343452');
    else{
      for(let i=0;i<34;i++){
        const x=60+r(i)*510;
        line(x,2,x-300,510,'#c3243226',r(4+i)*4)
      }
      at(309,319,.23,()=>label('血',0,0,230,'#a4192426',900,'center',jp));
    }
    header(B?'SKILL TREE':'Skill tree');
    cap('Innate technique',20,85,10,B?gold:red);
    title('Blood Manipulation',18,119,B?27:29,white,'left',256);
    if(B)diamond(336,93,26,'#bd794f','#49101a');else band(287,75,84,43,'#a80d20');
    label('6 CP',B?336:328,102,17,white,700,'center');
    const items=B?[['cut','Slicing Exorcism',195,185],['bind','Binding',103,274],['arrows','Red Scale',287,274],['charge','Convergence',195,355],['pierce','Piercing Blood',101,455],['life','Domain',288,455]]:[
      ['cut','Slicing Exorcism',91,187],['bind','Binding',285,245],['arrows','Red Scale',91,303],['charge','Convergence',285,355],['pierce','Piercing Blood',91,448],['life','Domain',285,462]
    ];
    const links=B?[
      'M195 185Q103 185 103 274','M103 274Q195 225 287 274',
      'M287 274Q287 355 195 355','M195 355Q101 355 101 455','M101 455H288'
    ]:[
      'M91 187H189V245H285','M285 245H189V303H91',
      'M91 303H189V355H285','M285 355H189V448H91','M91 448H189V462H285'
    ];
    links.forEach((d,i)=>{
      path(d,null,black,6);if(i===4)c.setLineDash([5,4]);
      path(d,null,i===4?'#9d7e78':B?gold:red,2);c.setLineDash([])
    });
    items.forEach(([id,t,x,y],i)=>{
      const sel=i===4,un=i<4,col=sel?white:un?B?gold:red:'#8c7a77';
      if(sel)glow(x,y,62,'#ca2034');
      const f=sel?'#c0182b':un?'#48101c':'#21191f';
      if(B){
        circle(x,y,24,f,col,1.4);circle(x,y,20,null,col,.5);
        if(sel){circle(x,y,29,null,gold,1);for(let z=0;z<4;z++)diamond(x+29*cos(z*P/2),y+29*sin(z*P/2),2,gold,gold)}
      }else{
        diamond(x,y,19,col,f);if(sel)diamond(x,y,23,red);
      }
      icon(i===5?'lock':id,x,y,1.06,sel?white:col);
      if(un){circle(x+17,y+14,6,B?gold:red);icon('check',x+17,y+14,.4,black,3)}
      c.font='600 12px '+sans;
      const width=c.measureText(t).width+14;
      rect(x-width/2,y+31,width,18,black);
      label(t,x,y+44,12,sel?white:un?muted:'#b39898',600,'center');
    });
    const panel=grad(0,527,0,748,B?'#341116':'#28141e',black);
    rect(0,527,390,227,panel);line(0,527,390,527,B?gold:red,1.3);
    if(B)diamond(195,527,3.8,gold,gold);else ink(22,524,68,6,red);
    cap('Ready to learn',21,557,10,B?gold:red);cap('32 CE',367,558,11,cool,'right');
    title('Piercing Blood',19,593,B?29:32);
    label('Pierce their guard with compressed blood.',21,620,15,white,500);
    label('92 base damage. Inflicts 6 bleed per turn.',21,641,15,white,500);
    icon('check',30,669,.64,B?gold:red,2.5);
    label('Convergence learned',46,674,13,muted,500);
    cta(699,'Unlock  ·  6 CP');nav('tree')
  }
  rect(0,0,390,844,black);
  if(screen==='life')life();else if(screen==='fight')fight();else tree();
  // A faint printed texture across the whole page, baked into the review still.
  const pixels=c.getImageData(0,0,c.canvas.width,c.canvas.height),data=pixels.data;
  for(let i=0;i<data.length;i+=4){const q=(r(i)-.43)*11;for(let j=0;j<3;j++)data[i+j]+=q}
  c.putImageData(pixels,0,0)
}
