// node render.mjs --out x.mp4 --from a --to b --width 854 | --stills 1,2 --out dir
import {chromium} from 'playwright-core';import fs from 'fs';import {spawn,execSync} from 'child_process';
const A=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1]};
const exe=process.env.BROWSER_EXE||['google-chrome','chromium'].map(n=>{try{return execSync('command -v '+n).toString().trim()}catch{return''}}).find(Boolean);
const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});const p=await b.newPage();p.setDefaultTimeout(900000);let bad=0;p.on('pageerror',e=>{console.log('PAGE',e.message);bad=1});p.on('console',m=>{if(m.type()=='error'&&!/net::/.test(m.text())){console.log('CON',m.text().slice(0,400));bad=1}});
await p.setContent('<body></body>');await p.addScriptTag({path:'dist/film.js'});await p.evaluate(()=>window.ready);await p.evaluate(([w,s])=>film.size(w,s),[+A('width',854),+A('ss',1.5)]);const frames=await p.evaluate(()=>film.frames);
if(A('ev'))fs.writeFileSync('ev.json',JSON.stringify(await p.evaluate(()=>EV)));
const fr=(t,o)=>p.evaluate(([t,o])=>film.draw(t,o).toDataURL('image/jpeg',.96),[t,o]).then(d=>Buffer.from(d.split(',')[1],'base64'));
if(A('stills')){fs.mkdirSync(A('out'),{recursive:true});let i=0;for(const t of A('stills').split(','))fs.writeFileSync(`${A('out')}/${String(i++).padStart(3,'0')}.jpg`,await fr(+t,{N:1}))}
else{const a=+A('from',0),e=Math.min(+A('to',frames),frames),f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf',process.env.CRF||'14','-pix_fmt','yuv420p',A('out')],{stdio:['pipe','inherit','inherit']});const T=Date.now();for(let i=a;i<e;i++){const j=await fr(i/30,{});if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r));if((i-a)%20==0)console.log(i,((Date.now()-T)/1000/(i-a+1)).toFixed(2)+'s/frame')}f.stdin.end();if(await new Promise(r=>f.on('close',r)))bad=1}
await b.close();if(bad)process.exit(1);
