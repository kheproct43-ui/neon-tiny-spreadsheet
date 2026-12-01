import*as fs from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
F=Math.floor,mn=Math.min,mx=Math.max,
E=i=>({e:['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!','#NAME?','#CIRC!'][i]}),X=v=>v?.e,
T=v=>(typeof v)[0],P=s=>[s.charCodeAt(0)-64,+s.slice(1)],
CO={'=':o=>!o,'<>':o=>!!o,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function parse(s){
let ts=[],i=0,m,op=v=>ts[i]?.[5]==v,bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a},
prim=()=>{
let t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){let[a,b]=t[3].replace(/\$/g,'').split(':').map(P);return b?['q',mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])]:['r',a[0],a[1]]}
if(t[4]){let w=t[4].toUpperCase();if(op('(')){let a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['e']}
let x=cmp();i++;return x;
},
un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:prim(),
pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a},
cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
for(TK.lastIndex=0;TK.lastIndex<s.length&&(m=TK.exec(s));)ts.push(m);
return cmp();
}
function solve(txt){
let M=new Map(),fs2=[],dp=new Map(),ci=new Set();
for(let l of txt.split('\n')){
if(!l)continue;
let t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),[c,r]=P(ref),x={ref,c,r};
if(s[0]=='=')x.a=parse(s.slice(1)),fs2.push(x);
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x);
}
let wk=(n,o)=>{
let k=n[0],g;
if(k=='r')(g=M.get(n[2]*32+n[1]))?.a&&o.add(g);
else if(k=='q')for(g of fs2)g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&o.add(g);
else if(k=='b')wk(n[2],o),wk(n[3],o);
else if(k=='u')wk(n[2],o);else if(k=='p')wk(n[1],o);
else if(k=='f')for(g of n[2])wk(g,o);
};
for(let f of fs2){let o=new Set();wk(f.a,o);dp.set(f,o)}
for(let f of fs2){let vs=new Set(),q=[...dp.get(f)];for(let w of q){if(w===f){ci.add(f);break}if(!vs.has(w))vs.add(w),q.push(...dp.get(w))}}
let fin=x=>Number.isFinite(x)?x:E(1),
cv=(c,r)=>{let x=M.get(r*32+c);return!x?null:!x.a?x.v:ci.has(x)?E(6):'v'in x?x.v:(x.v=ev(x.a)??0)},
N=v=>T(v)=='n'?v:v===null?0:X(v)?v:T(v)=='b'?+v:(v=NR.exec(v))?+v[1]/(v[2]?100:1):E(0),
S=v=>T(v)=='s'?v:v===null?'':X(v)?v:T(v)=='b'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15))),
B=v=>T(v)=='b'?v:X(v)?v:v===null?!1:T(v)=='n'?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(0),
Z=n=>{let x=N(ev(n));return X(x)?x:Math.trunc(x)},
rk=v=>T(v)=='n'?0:T(v)=='s'?1:2,
cm=(a,b)=>{
if(a===null&&b===null)return 0;
if(a===null)a=T(b)=='n'?0:T(b)=='s'?'':!1;
if(b===null)b=T(a)=='n'?0:T(a)=='s'?'':!1;
let ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;
if(ra==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
return+a<+b?-1:+a>+b?1:0;
},
rq=n=>n[0]=='q'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null,
sn=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
ns=a=>{let o=[];for(let x of a){let q=rq(x),v;if(q){for(v of sn(q)){if(X(v))return v;T(v)=='n'&&o.push(v)}}else{if(X(v=N(ev(x))))return v;o.push(v)}}return o},
sm=x=>x.reduce((p,q)=>p+q,0),
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||X(x)||rk(x)!=rk(v))continue;let o=cm(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
ar=(a,l,h=l)=>a.length<l||a.length>h,
sd=(a,lf)=>{if(ar(a,1,2))return E(0);let t=S(ev(a[0])),n;return X(t)?t:X(n=a[1]?Z(a[1]):1)?n:n<0?E(0):lf?t.slice(0,n):n?t.slice(-n):''},
dp2=(a,k)=>{if(ar(a,1))return E(0);let n=N(ev(a[0])),s,d;return X(n)?n:(s=F(n),s<61||s>2958465?E(1):(d=new Date((s-25569)*864e5),k<1?d.getUTCFullYear():k<2?d.getUTCMonth()+1:d.getUTCDate()))},
FN=Object.assign(Object.create(null),{
SUM:a=>{let x=ns(a);return X(x)?x:fin(sm(x))},
AVERAGE:a=>{let x=ns(a);return X(x)?x:x.length?fin(sm(x)/x.length):E(4)},
MIN:a=>{let x=ns(a);return X(x)?x:x.reduce((m,y)=>y<m?y:m,x[0]??0)},
MAX:a=>{let x=ns(a);return X(x)?x:x.reduce((m,y)=>y>m?y:m,x[0]??0)},
COUNT:a=>{let n=0,q,v;for(let x of a)if(q=rq(x)){for(v of sn(q))T(v)=='n'&&n++}else(v=ev(x),T(v)=='n'||T(v)=='b'||(T(v)=='s'&&!X(N(v))))&&n++;return n},
IF:a=>{if(ar(a,2,3))return E(0);let c=B(ev(a[0]));return X(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{if(ar(a,3,4))return E(0);let v=ev(a[0]),q,c,p,k;if(X(v))return v;if(v===null)return E(2);if(!(q=rq(a[1])))return E(0);if(X(c=Z(a[2])))return c;if(X(p=a[3]?B(ev(a[3])):!0))return p;return c<1?E(0):c>q[2]-q[0]+1?E(3):(k=lk(v,sn([q[0],q[1],q[0],q[3]]),p?1:0))<0?E(2):cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ar(a,2,3))return E(0);let q=rq(a[0]),r,c=1;if(!q)return E(0);if(X(r=Z(a[1])))return r;if(a[2]){if(X(c=Z(a[2])))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;return r<1||c<1?E(0):r>q[3]-q[1]+1||c>q[2]-q[0]+1?E(3):cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ar(a,2,3))return E(0);let v=ev(a[0]),q,t=1,k;if(X(v))return v;if(v===null)return E(2);if(!(q=rq(a[1])))return E(0);if(a[2]){if(X(t=Z(a[2])))return t;t=Math.sign(t)}return q[1]!=q[3]&&q[0]!=q[2]?E(2):(k=lk(v,sn(q),t))<0?E(2):k+1},
CONCAT:a=>{let s='',q,v,t;for(let x of a)for(v of(q=rq(x))?sn(q):[ev(x)]){if(X(t=S(v)))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ar(a,1))return E(0);let t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(ar(a,3))return E(0);let p=[],v;for(let x of a){if(X(v=Z(x)))return v;p.push(v)}let[y,m,d]=p,s=Date.UTC(y,m-1,d)/864e5+25569;return y<1900||y>9999||s<61||s>2958465?E(1):s},
YEAR:a=>dp2(a,0),MONTH:a=>dp2(a,1),DAY:a=>dp2(a,2),
});
function ev(n){
let k=n[0],v,x,y,op,a,b;
if(k=='l')return n[1];if(k=='r')return cv(n[1],n[2]);if(k=='q')return E(0);if(k=='e')return E(5);
if(k=='u')return v=ev(n[2]),n[1]=='+'?v:X(x=N(v))?x:x===0?0:-x;
if(k=='p')return X(x=N(ev(n[1])))?x:x/100;
if(k=='f')return FN[n[1]]?FN[n[1]](n[2]):E(5);
op=n[1];a=ev(n[2]);b=ev(n[3]);
if(op=='&')return X(x=S(a))?x:X(y=S(b))?y:x+y;
if(op in CO)return X(a)?a:X(b)?b:CO[op](cm(a,b));
if(X(x=N(a)))return x;if(X(y=N(b)))return y;
if(op=='/')return y?fin(x/y):E(4);
if(op=='^')return!x&&!y?E(1):!x&&y<0?E(4):fin(x**y);
return fin(op=='+'?x+y:op=='-'?x-y:x*y);
}
let fm=v=>X(v)?v.e:T(v)=='b'?(v?'TRUE':'FALSE'):T(v)=='s'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
return fs2.map(f=>`${f.ref}\t${fm(cv(f.c,f.r))}\n`).join('');
}
for(let id of fs.readdirSync(I).sort()){fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,solve(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))}
