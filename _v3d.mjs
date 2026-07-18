import { chromium } from 'playwright';
const b = await chromium.launch({args:['--use-gl=swiftshader','--ignore-gpu-blocklist']});
for (const [r,name] of [['/feelandplay','feel3d'],['/techandspec','tech3d']]){
  const p = await b.newPage({viewport:{width:1440,height:900}});
  const errs=[];
  p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  p.on('pageerror',e=>errs.push('PAGEERR:'+e.message));
  await p.goto('http://127.0.0.1:3333'+r,{waitUntil:'load',timeout:40000});
  await p.waitForTimeout(6000); // let GLB + textures load
  const canvasReady = await p.evaluate(()=>!!document.querySelector('.fp-canvas.ready,.ts-canvas.ready'));
  const glOk = await p.evaluate(()=>{const c=document.querySelector('canvas');const gl=c&&(c.getContext('webgl2')||c.getContext('webgl'));return !!gl;});
  await p.screenshot({path:`/tmp/kn-${name}-a.png`});
  if(name==='feel3d'){ await p.click('[data-od-id="finish-tsuya-sumi"]').catch(()=>{}); await p.waitForTimeout(1500); await p.screenshot({path:`/tmp/kn-${name}-b.png`}); }
  if(name==='tech3d'){ await p.hover('[data-od-id="part-switches"]').catch(()=>{}); await p.waitForTimeout(1800); await p.screenshot({path:`/tmp/kn-${name}-b.png`}); }
  console.log(r+' canvasReady='+canvasReady+' glOk='+glOk+' errors='+JSON.stringify(errs.filter(e=>!/ERR_ABORTED/.test(e)).slice(0,6)));
  await p.close();
}
await b.close();
