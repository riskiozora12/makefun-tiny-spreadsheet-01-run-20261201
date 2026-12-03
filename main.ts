import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const isE=v=>v&&typeof v=='object',fin=x=>Number.isFinite(x)?x:U,TH=e=>{throw e};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Rg=(a,b)=>['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(src,c,r){
const ts=[];
const TR=/(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<=|>=|<>|[+\-*/^&%(),<>=])/g;
let m,SR=0;
while((m=TR.exec(src))!==null){
if(m[1]!==undefined)ts.push(['n',+m[1]]);
else if(m[2]!==undefined)ts.push(['n',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]!==undefined){const p=m[3].replaceAll('$','').split(':'),a=rc(p[0]),t=p[1]?Rg(a,rc(p[1])):['r',a[0],a[1]];ts.push(t);if(p[1]&&c>=t[1]&&c<=t[3]&&r>=t[2]&&r<=t[4])SR=1}
else if(m[4]!==undefined)ts.push(['w',m[4].toUpperCase()]);
else ts.push(['o',m[5]])}
let i=0;
const isO=v=>ts[i]&&ts[i][0]=='o'&&ts[i][1]==v;
const ex=v=>{if(!isO(v))throw 0;i++};
function prim(){const t=ts[i++];if(!t)throw 0;
if(t[0]!='w'&&t[0]!='o')return t;
if(t[0]=='w'){if(isO('(')){i++;const a=[];while(!isO(')')){a.push(expr(0));if(!isO(','))break;i++}ex(')');return['f',t[1],a]}if(t[1]=='TRUE'||t[1]=='FALSE')return['n',t[1]=='TRUE'];return t}
if(t[0]=='o'&&t[1]=='('){const e=expr(0);ex(')');return e}
throw 0}
function expr(p){let a=isO('-')||isO('+')?['u',ts[i++][1],expr(6)]:prim();
for(;;){if(isO('%')){i++;a=['u','%',a]}else{const t=ts[i];if(!t||t[0]!='o')break;const q=PR[t[1]];if(q===undefined||q<p)break;i++;a=['b',t[1],a,expr(q+1)]}}
return a}
const t=expr(0);if(i<ts.length)throw 0;t.sr=SR;return t}
const NTR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?TH(v):typeof v=='boolean'?v?1:0:NTR.test(v)?parseFloat(v)/(v.includes('%')?100:1):TH(V);
const nTx=n=>n===0?'0':String(Number(n.toPrecision(15)));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?TH(v):typeof v=='boolean'?v?'TRUE':'FALSE':nTx(v);
const toB=v=>typeof v=='boolean'?v:isE(v)?TH(v):v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:TH(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const r=rk(a)-rk(b);if(r)return Math.sign(r);if(rk(a)==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return Math.sign(a-b)};
const sameT=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
let AT;
const cv=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;x.v=C;try{x.v=ev(x.ast)}catch(e){x.v=e&&e.e?e:V}if(x.v===null)x.v=0;return x.v};
const rect=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const cellsOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q)for(const v of cellsOf(q)){if(isE(v))TH(v);if(typeof v=='number')o.push(v)}else o.push(toN(ev(x)))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sameT(x,v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=Math.trunc,bad=(a,l,h)=>a.length<l||a.length>h;
const vr=(a,l,h)=>{if(bad(a,l,h))TH(V);const v=ev(a[0]);if(isE(v))TH(v);if(v===null)TH(A);const q=rect(a[1]);if(!q)TH(V);return[v,q]};
const side=(a,l)=>{if(bad(a,1,2))return V;const t=toT(ev(a[0])),n=a.length==2?wh(toN(ev(a[1]))):1;return n<0?V:l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(bad(a,1,1))return V;const n=Math.floor(toN(ev(a[0])));if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>fin(nums(a).reduce((s,n)=>s+n,0)),
AVERAGE:a=>{const x=nums(a);return x.length?fin(x.reduce((s,n)=>s+n,0)/x.length):D},
MIN:a=>{const x=nums(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cellsOf(q))if(typeof v=='number')n++;continue}try{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NTR.test(v)))n++}catch(e){}}return n},
IF:a=>{if(bad(a,2,3))return V;return toB(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const[v,q]=vr(a,3,4);const col=wh(toN(ev(a[2])));const ap=a.length==4?toB(ev(a[3])):true;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=look(v,cellsOf(['R',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return A;return cv(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(bad(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let row=wh(toN(ev(a[1])));let col=1;if(a.length==3)col=wh(toN(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return cv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{const[v,q]=vr(a,2,3);let t=1;if(a.length==3)t=Math.sign(wh(toN(ev(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,cellsOf(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cellsOf(q):[ev(x)])s+=toT(v)}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(bad(a,1,1))return V;return toT(ev(a[0])).length},
DATE:a=>{if(bad(a,3,3))return V;const[y,m,d]=a.map(x=>wh(toN(ev(x))));if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return U;return s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
const EV={n:n=>n[1],r:n=>cv(n[1],n[2]),R:()=>V,w:()=>M};
function ev(n){const k=n[0];if(k in EV)return EV[k](n);
if(k=='u'){const v=ev(n[2]);if(n[1]=='%')return toN(v)/100;if(n[1]=='+')return v;const x=toN(v);return x==0?0:-x}
if(k=='f'){const f=Object.hasOwn(F,n[1])?F[n[1]]:0;return f?f(n[2]):M}
return bn(n)}
function bn(n){const op=n[1],a=ev(n[2]);
if(op=='&')return toT(a)+toT(ev(n[3]));
if(PR[op]==1){if(isE(a))return a;const b=ev(n[3]);if(isE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toN(a),y=toN(ev(n[3]));
if(op=='/')return y==0?D:fin(x/y);
if(op!='^')return fin({'+':x+y,'-':x-y,'*':x*y}[op]);
if(x==0&&y==0)return U;
if(x==0&&y<0)return D;
const p=Math.pow(x,y);return p!=p?U:fin(p)}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):nTx(v);
const con=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of readdirSync(I).sort()){
const cs=[...readFileSync(I+'/'+id+'/workbook.txt','utf8').matchAll(/([A-Z])([1-9]\d{0,2})\t([^\n]*)/g)].map(m=>({c:m[1].charCodeAt(0)-64,r:+m[2],ref:m[1]+m[2],content:m[3]}));
AT=new Map();
const forms=[];
for(const x of cs){x.f=x.content[0]=='=';if(x.f){try{x.ast=parse(x.content.slice(1),x.c,x.r)}catch(e){x.ast=['R',0,0,0,0]}if(x.ast.sr)x.v=C;forms.push(x)}else x.v=con(x.content);AT.set(x.r*32+x.c,x)}
let o='';
for(const x of forms)o+=x.ref+'\t'+fmt(cv(x.c,x.r))+'\n';
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',o)}
