/* Paints every curse once and puts the finished pictures in img/curses. The game only shows those: working the flesh out takes a phone seconds.
   Run it again after a change to js/art.js or tools/horror.js, and raise the number in BD.art (js/art.js), so that nobody sees the old ones.
   NODE_PATH=$(npm root -g) node tools/bake.js [id id ...] */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),OUT=path.join(R,'img','curses'),W=1104,H=992;
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch(),errs=[];
  const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setContent('<script>window.BD={}</script>');for(const f of ['js/art.js','tools/horror.js'])await p.addScriptTag({path:path.join(R,f)});return p;};
  const pages=await Promise.all([open(),open(),open()]);
  const ids=process.argv.length>2?process.argv.slice(2):await pages[0].evaluate(()=>BD.CURSES);
  let sum=0;const left=ids.slice();
  await Promise.all(pages.map(async p=>{let id;while((id=left.shift())){
    const u=await p.evaluate(([id,W,H])=>new Promise((ok,no)=>{const m=new Image();m.onerror=()=>no(new Error('cannot paint '+id));m.onload=()=>{const k=document.createElement('canvas');k.width=W;k.height=H;k.getContext('2d').drawImage(m,0,0,W,H);ok(k.toDataURL('image/webp',.82));};
      m.src='data:image/svg+xml,'+encodeURIComponent(BD.paint(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" '));}),[id,W,H]);
    const d=Buffer.from(u.split(',')[1],'base64');if(!u.startsWith('data:image/webp')||d.length<9000)throw new Error('empty picture '+id);
    fs.writeFileSync(path.join(OUT,id+'.webp'),d);sum+=d.length;}}));
  await b.close();if(errs.length)throw new Error(errs.join('; '));
  console.log(ids.length+' curses, '+Math.round(sum/1024)+' KB');
})().catch(e=>{console.error(e.message);process.exit(1);});
