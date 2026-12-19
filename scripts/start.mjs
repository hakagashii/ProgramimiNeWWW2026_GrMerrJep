import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {setTimeout as delay} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
if(!existsSync('.env')) {console.error('Ekzekutoni npm run configure fillimisht.');process.exit(1);}
process.loadEnvFile('.env');
const port=Number(process.env.PORT||3001);
const children=[];let stopping=false;
function stop(code=0){if(stopping)return;stopping=true;for(const child of children)child.kill('SIGTERM');process.exitCode=code;}
for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>stop());
function launch(args){const p=spawn(process.execPath,args,{stdio:'inherit',env:process.env});children.push(p);p.on('error',e=>{console.error(e.message);stop(1)});p.on('exit',code=>{if(!stopping){console.error('Një shërbim u ndal. Kontrolloni logun më lart.');stop(code||1)}});return p;}
launch(['server/index.js']);
let ready=false;
for(let i=0;i<40&&!stopping;i++){
 try{const r=await fetch(`http://127.0.0.1:${port}/api/health`,{signal:AbortSignal.timeout(1000)});const j=await r.json();if(r.ok&&j.ok&&j.database==='connected'){ready=true;break;}}catch{}
 await delay(500);
}
if(!ready){if(!stopping){console.error('Backend-i nuk kaloi kontrollin e shëndetit. Kontrolloni MongoDB dhe .env.');stop(1)}}else if(!stopping){console.log('Backend-i dhe MongoDB janë aktivë. Po niset frontend-i.');launch(['node_modules/vite/bin/vite.js','--host','127.0.0.1','--strictPort']);}
