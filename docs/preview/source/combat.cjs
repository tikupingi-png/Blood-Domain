// Run the real UI in a fresh, disposable mobile context. Only this test grants the moves.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'../../..');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});
  try{
    const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:2,isMobile:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    await p.route('https://blood-domain.test/**',route=>{
      const file=new URL(route.request().url()).pathname;
      if(file==='/favicon.ico')return route.fulfill({status:204});
      return route.fulfill({path:path.join(root,file)});
    });
    await p.goto('https://blood-domain.test/index.html');
    p.setDefaultTimeout(4000);
    const tap=key=>p.locator('[data-a="'+key+'"]').tap();
    const canvas=p.locator('#over canvas');
    const overlay=p.locator('#over');
    async function fight(tech){
      await p.evaluate(tech=>{
        const G=BD.newLife({tech,clan:tech==='limitless'?'gojo':'zenin'});
        G.cur=null;
        G.nodes.t_d=1;
        BD.save();
      },tech);
      await p.reload();
      await tap('go');
      await tap('patrol');
      await p.evaluate(()=>{
        const act=BD.FIGHT.act;
        window.turns=[];
        BD.FIGHT.act=(a,o)=>{turns.push(a);return act(a,o)};
      });
    }
    for(const id of ['limitless','shadows','projection','boogie']){
      await fight(id);
      await tap('do|dom');
      await canvas.waitFor();
      const bounds=await canvas.boundingBox();
      assert.equal(bounds.width,390);
      assert.equal(bounds.height,844);
      await p.waitForTimeout(330);
      assert.equal(await p.evaluate(()=>turns.length),0);
      await p.touchscreen.tap(155,350);
      await overlay.waitFor({state:'hidden'});
      await p.waitForTimeout(80);
      assert.deepEqual(await p.evaluate(()=>turns),['dom']);
      assert.equal(await p.evaluate(()=>BD.FIGHT.f.domUsed),1);
      console.log('Full screen and one turn on skip',id);
    }
    await fight('shadows');
    await p.evaluate(()=>{
      BD.FIGHT.spark=()=>true;
      BD.G.used.ring=1;
      const flash=BD.BLACKFLASH;
      BD.BLACKFLASH=(cv,done)=>{
        const cancel=flash(cv,done);
        window.hasFilm=typeof cancel==='function';
        return cancel;
      };
    });
    // The test watches the actual timing ring, then dispatches a hit on target.
    await tap('do|strike');
    await p.waitForFunction(()=>parseFloat(document.getElementById('rr')?.getAttribute('r'))<=48);
    await p.evaluate(()=>document.querySelector('#over').dispatchEvent(new PointerEvent('pointerdown')));
    await canvas.waitFor();
    assert.equal(await p.evaluate(()=>window.hasFilm),true);
    await overlay.waitFor({state:'hidden'});
    assert.deepEqual(await p.evaluate(()=>turns),['strike']);
    assert.equal(await p.evaluate(()=>BD.FIGHT.f.flash),1);
    console.log('Black Flash resolved once after a successful ring');
    await p.emulateMedia({reducedMotion:'reduce'});
    await fight('projection');
    await tap('do|dom');
    await canvas.waitFor();
    await overlay.waitFor({state:'hidden',timeout:1800});
    assert.deepEqual(await p.evaluate(()=>turns),['dom']);
    assert.deepEqual(errors,[]);
    console.log('Reduced motion completion, no browser errors');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
