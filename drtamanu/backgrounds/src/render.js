const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/bg.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
const out=process.argv[2];fs.mkdirSync(out+'/text',{recursive:true});fs.mkdirSync(out+'/blank',{recursive:true});
for(const mode of ['text','blank']){await p.evaluate(m=>document.body.className=m,mode);
 for(const s of await p.$$('section.s')){const id=await s.getAttribute('data-id');await s.screenshot({path:`${out}/${mode}/bg_${id}.png`});}}
await b.close()})();
