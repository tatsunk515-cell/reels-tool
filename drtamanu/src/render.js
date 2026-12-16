const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/slides.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const ss=await p.$$('section.s');const out=process.argv[2];require('fs').mkdirSync(out,{recursive:true});
for(let i=0;i<ss.length;i++){await ss[i].screenshot({path:`${out}/drtamanu_sleep_${String(i+1).padStart(2,'0')}.png`});}
await b.close();console.log(ss.length)})();
