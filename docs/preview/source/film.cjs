// Offline QA/export only. The game itself needs no dependencies.
// node docs/preview/source/film.cjs [stills|video|test]
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {spawn,execFileSync}=require('node:child_process'),{once}=require('node:events');
const target=path.resolve(__dirname,'..');
const file=path.resolve(target,'../../js/domains.js');
const mode=process.argv[2]||'stills';
const movies=[['limitless',5.35,[.97,1.93,2.77,3.83]],['shadows',5.25,[1.09,2.22,3.23,3.86]],
  ['projection',5.55,[1.13,2.24,3.42,4.11]],['flash',1.02,[.16,.25,.37,.59]]];
const errors=[];
async function setup(browser,reduce=false){
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,reducedMotion:reduce?'reduce':'no-preference'});
  p.on('pageerror',err=>errors.push(err.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.setContent('<style>*{margin:0}canvas{display:block;width:100vw;height:100dvh;background:#050308}</style><canvas></canvas>');
  if(mode==='stills'||mode==='video'){
    // Advance the movie by frame number. Export can take longer than wall time.
    await p.clock.install({time:new Date(2026,0,1)});
    await p.clock.pauseAt(new Date(2026,0,1,0,0,2));
  }
  await p.addScriptTag({path:file});
  await p.evaluate(()=>{
    let pending=new Map(),num=0;
    window.requestAnimationFrame=fn=>{pending.set(++num,fn);return num};
    window.cancelAnimationFrame=n=>pending.delete(n);
    window.step=ms=>{const f=[...pending.values()];pending.clear();f.forEach(fn=>fn(ms))};
    const canvas=window.surface=document.querySelector('canvas');
    window.openFilm=(id,repeat)=>{
      window.count=0;
      const paint=id==='flash'?BD.BLACKFLASH:BD.DOMAINS[id];
      window.stopFilm=paint(canvas,()=>{count++},repeat==null?undefined:{repeat});
      step(0);
    };
  });
  return p;
}
async function stills(p){
  for(const [id,,times] of movies){
    await p.evaluate(id=>openFilm(id,false),id);
    for(const [i,t] of times.entries()){
      const buf=await p.evaluate(t=>{step(t*1000);return surface.toDataURL('image/jpeg',.955).split(',')[1]},t);
      fs.writeFileSync(path.join(target,id+'-'+i+'.jpg'),Buffer.from(buf,'base64'));
    }
    await p.evaluate(()=>stopFilm());
  }
  const frames=movies.flatMap(([id,,times])=>times.map((_,i)=>id+'-'+i+'.jpg'));
  function sheet(list,grid,size,name){
    execFileSync('montage',[...list,'-tile',grid,'-geometry',size+'+4+4','-background','#150a11','-quality','94',name],{cwd:target});
  }
  sheet([frames[2],frames[7],frames[9],frames[14]],'4x1','312x676','domains.jpg');
  sheet(frames,'4x4','262x567','frames.jpg');
  for(const image of frames)fs.unlinkSync(path.join(target,image));
}
async function video(p){
  const fps=30,output=path.join(target,'domains.mp4');
  const enc=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-',
    '-vf','scale=780:1688:out_color_matrix=bt709:out_range=tv,format=yuv420p','-an','-vcodec','libx264','-preset','medium','-threads','3',
    '-crf','20','-maxrate','4400k','-bufsize','6650k','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',output],
    {stdio:['pipe','ignore','inherit']});
  const exit=once(enc,'close');
  try{
    for(const [id,len] of movies){
      await p.evaluate(id=>openFilm(id,false),id);
      for(let f=0;f<Math.round(fps*len);f++){
        const buf=await p.evaluate(i=>{
          // Sample at 60Hz for normal quality, recording alternate frames.
          if(i){step((i-.5)*1000/30);step(i*1000/30)}
          if(count!==0) throw Error('shot ended early at '+i);
          return surface.toDataURL('image/jpeg',.981).split(',')[1];
        },f);
        if(!enc.stdin.write(Buffer.from(buf,'base64')))await once(enc.stdin,'drain');
      }
      await p.evaluate(()=>stopFilm());
      console.log('Rendered',id);
    }
  }finally{enc.stdin.end()}
  assert.equal((await exit)[0],0);
}
async function test(browser,p){
  for(const [id,len] of movies){
    const data=await p.evaluate(({id,len})=>{
      const durations=[];
      for(let i=0;i<2;i++){
        openFilm(id);
        const t=i&&id!=='flash'?1.32:len;
        const ms=[];
        for(let j=1;j<t*60;j++){
          const start=performance.now();step(j*1000/60);ms.push(performance.now()-start)
        }
        if(count)throw Error('short '+id);
        step(t*1000+5);step(t*1000+55);
        if(count!==1)throw Error('completion '+id);
        durations.push(t);
        if(!i)window.rate=ms.sort((a,b)=>a-b)[Math.floor(ms.length*.95)];
      }
      openFilm(id,false);
      for(let j=1;j<25;j++)step(j*42);
      return {durations,rate,cap:surface.width*surface.height};
    },{id,len});
    await p.touchscreen.tap(111,222);
    assert.equal(await p.evaluate(()=>count),1,'tap must finish');
    assert.equal(await p.evaluate(()=>{stopFilm();return count}),1);
    assert.ok(data.cap<=730000);
    console.log(id,JSON.stringify(data));
  }
  // The actual overlay is replaced after every action. Remember the life, not the DOM.
  await p.evaluate(()=>{
    let calls=0;
    const cast=()=>{
      const cv=document.createElement('canvas');
      const cancel=BD.DOMAINS.limitless(cv,()=>calls++);
      step(0);step(1400);
      return cancel;
    };
    BD.G={};
    const first=cast();
    if(calls)throw Error('new life got a short film');
    first();
    cast();
    if(calls!==2)throw Error('second canvas lost the repeat');
    BD.G={};
    const fresh=cast();
    if(calls!==2)throw Error('repeat carried into a new life');
    fresh();
    const skipped=document.createElement('canvas');
    BD.BLACKFLASH(skipped,()=>calls++);
    step(0);
    skipped.stop=true;
    step(2000);
    if(calls!==3)throw Error('game skip spent a second turn');
    delete BD.G;
  });
  const q=await setup(browser,true);
  for(const [id] of movies){
    await q.evaluate(id=>{openFilm(id);window.first=surface.toDataURL();step(150);if(surface.toDataURL()!==first)throw Error('motion')},id);
    await q.waitForFunction(()=>count===1,undefined,{polling:45,timeout:1400});
  }
  await q.close();
  console.log('PASS reduced motion, repeats, skip and one completion');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-gpu']});
  try{
    const p=await setup(browser);
    if(mode==='stills')await stills(p);else if(mode==='video')await video(p);else await test(browser,p);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
