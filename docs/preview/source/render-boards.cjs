// Run from the repository root with Node and Playwright installed for QA only.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-gpu']});
 try{
   const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
   await p.addScriptTag({path:path.join(__dirname,'boards.js')});
   for(const theme of ['redline','votive'])for(const screen of ['life','fight','skills']){
     const buf=await p.evaluate(({theme,screen})=>{
       const source=document.createElement('canvas');source.width=1170;source.height=2532;
       const ctx=source.getContext('2d');ctx.scale(3,3);board(ctx,theme,screen);
       const view=document.createElement('canvas');view.width=390;view.height=844;
       const out=view.getContext('2d');out.imageSmoothingQuality='high';out.drawImage(source,0,0,390,844);
       return view.toDataURL('image/png').split(',')[1];
     },{theme,screen});
     fs.writeFileSync(path.join(__dirname,'..',theme+'-'+screen+'.png'),Buffer.from(buf,'base64'));
   }
   for(const theme of ['redline','votive']){
     const base=path.join(__dirname,'..',theme);
     require('node:child_process').execFileSync('convert',[base+'-life.png',base+'-fight.png',base+'-skills.png','+append',base+'.png']);
   }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
