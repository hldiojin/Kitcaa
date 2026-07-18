import { chromium } from 'playwright';
const routes = ['/feelandplay','/techandspec','/contact','/craftanddesign'];
const b = await chromium.launch();
for (const r of routes) {
  const p = await b.newPage({ viewport:{width:1440,height:900}});
  const imgs = new Set();
  p.on('response', res => { const u=res.url(); if(/\.(webp|jpg|png|svg|mp4|glb)(\?|$)/i.test(u) && !u.includes('/_next/static')) imgs.add(u.replace(/\?.*/,'')); });
  try {
    await p.goto('https://kasane-keyboard.com'+r, {waitUntil:'networkidle', timeout:45000});
    await p.waitForTimeout(3500);
    for(let y=0;y<8000;y+=1200){await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(300);}
    await p.waitForTimeout(500);
    const txt = await p.evaluate(()=>document.body.innerText.replace(/\n{3,}/g,'\n\n'));
    console.log('\n========== '+r+' ==========');
    console.log(txt.slice(0,4000));
    console.log('--- media on '+r+' ---');
    console.log([...imgs].join('\n'));
  } catch(e){ console.log(r+' ERROR '+e.message); }
  await p.close();
}
await b.close();
