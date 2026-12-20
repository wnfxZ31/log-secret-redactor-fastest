import {readFileSync as r,writeFileSync as w,readdirSync as d} from 'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const n=d(I)[0];
let s=r(I+'/'+n,'latin1');
if(s.includes('_'))s=s.replace(/(?:[sp]k|mfk)_[A-Za-z0-9_-]{12,}/g,'[KEY]');
// Email pass, exactly /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g but O(n):
// a match is anchored by its '@': local part is the maximal run of local
// chars before it (bounded by the resume point), and the domain ends at
// the rightmost dot followed by 2+ letters (greedy backtracking's choice).
const L=new Uint8Array(256),D=new Uint8Array(256);
for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789')L[c.charCodeAt(0)]=D[c.charCodeAt(0)]=1;
for(const c of '._%+-')L[c.charCodeAt(0)]=1;
D[46]=D[45]=1;
if(s.includes('@')){
 const out=[];let last=0,pos=0;
 for(;;){
  const at=s.indexOf('@',pos);if(at<0)break;
  let l=at;while(l>last&&L[s.charCodeAt(l-1)])l--;
  if(l===at){pos=at+1;continue}
  let e=at+1;while(e<s.length&&D[s.charCodeAt(e)])e++;
  let end=-1;
  for(let p=e-1;p>at+1;p--){
   if(s.charCodeAt(p)!==46)continue;
   let q=p+1;
   while(q<e){const x=s.charCodeAt(q);if(x>=65&&x<=90||x>=97&&x<=122)q++;else break}
   if(q-p>=3){end=q;break}
  }
  if(end<0){pos=at+1;continue}
  out.push(s.slice(last,l),'[EMAIL]');last=end;pos=end;
 }
 out.push(s.slice(last));s=out.join('');
}
s=s.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g,'[CARD]');
w(O+'/'+n.replace(/\.in$/,'.out'),s,'latin1');
