import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
const file=new URL('../.env',import.meta.url);
if(!existsSync(file)){
 const sample=readFileSync(new URL('../.env.example',import.meta.url),'utf8');
 writeFileSync(file,sample.replace('replace-with-a-long-random-secret',randomBytes(32).toString('hex')),{mode:0o600,flag:'wx'});
 console.log('U krijua .env me session secret të rastësishëm.');
}else console.log('.env ekziston; nuk u ndryshua.');
