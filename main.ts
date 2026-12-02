import*as F from'fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
TK=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|.))/g,
NR=/^\s*([+-]?(?:\d+\.?|\.\d)\d*(?:e[+-]?\d+)?)\s*(%?)\s*$/i,
ER='#VALUE! #NUM! #N/A #REF! #DIV/0! #NAME? #CIRC!'.split(' '),
{min:mn,max:mx,trunc:tr,floor:fl,sign:sg}=Math,U=864e5,K=25569,
P=s=>[s.charCodeAt()-64,+s.slice(1)],
R=s=>{let[a,b,d,g]=s.replace(/\$/g,'').split(':').flatMap(P);return d?[mn(a,d),mn(b,g),mx(a,d),mx(b,g)]:[a,b]},
E=i=>{throw{e:ER[i]}},ok=v=>{if(v?.e)throw v;return v},fi=x=>isFinite(x)?x:E(1),
ds=s=>s<61|s>2958465?E(1):s,A=(a,l,h=l)=>a.length<l|a.length>h&&E(0),
rq=v=>v?.pop?v:E(0),sm=x=>x.reduce((p,q)=>p+q,0)
for(let d of F.readdirSync(I)){
let M={},fs=[],
cv=(c,r,x=M[r*32+c])=>{if(!x)return;if(!x.t||'v'in x)return x.v;try{x.v=D(ev(x.t))??0}catch(z){x.v=z}return x.v},
C=(c,r)=>ok(cv(c,r)),D=v=>v?.pop?v[2]?E(0):C(v[0],v[1]):v,
N=v=>(v=D(v))===+v?v:v==null?0:v===!!v?+v:(v=NR.exec(v))?+v[1]/(v[2]?100:1):E(0),
S=v=>(v=D(v))==null?'':v===''+v?v:v===!!v?v?'TRUE':'FALSE':+(v||0).toPrecision(15)+'',
B=v=>(v=D(v))===!!v?v:v==null?!1:v===+v?!!v:/^(true|false)$/i.test(v)?!/^f/i.test(v):E(0),
Z=v=>tr(N(v)),rk=v=>v===+v?0:v===''+v?1:2,
cm=(a,b,p)=>a===b?0:(a??=[0,'',!1][rk(b)],b??=[0,'',!1][rk(a)],(p=rk(a))-rk(b)||(p==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))),
sn=([u,w,x=u,y=w],z,o=[])=>{for(let r=w;r<=y;r++)for(let c=u;c<=x;c++)o.push(z?M[r*32+c]:cv(c,r));return o},
ns=a=>a.flatMap(x=>x?.pop?sn(x).filter(v=>ok(v)===+v):N(x)),
lk=(v,l,t)=>{let f=-1,k=0,x,o;for(;k<l.length;k++)if((x=l[k])!=null&&!x.e&&rk(x)==rk(v))if(o=cm(x,v),!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break;return f<0?E(2):f},
sd=(a,lf)=>{A(a,1,2);let t=S(a[0]),n=1 in a?Z(a[1]):1;return n<0?E(0):lf?t.slice(0,n):n?t.slice(-n):''},
dp=(a,k)=>(A(a,1),+new Date((ds(fl(N(a[0])))-K)*U).toISOString().split(/\D/)[k]),
FN={__proto__:null,
SUM:a=>fi(sm(ns(a))),AVERAGE:a=>(a=ns(a),a.length?fi(sm(a)/a.length):E(4)),
MIN:a=>mn(...ns(a),1/0)%(1/0)||0,MAX:a=>mx(...ns(a),-1/0)%(1/0)||0,
VLOOKUP:a=>{A(a,3,4);let v=D(a[0]),[u,w,x=u,y=w]=rq(a[1]),c=Z(a[2]);v==null&&E(2);return c<1?E(0):u+c-1>x?E(3):C(u+c-1,w+lk(v,sn([u,w,u,y]),3 in a?+B(a[3]):1))},
INDEX:a=>{A(a,2,3);let[u,w,x=u,y=w]=rq(a[0]),r=Z(a[1]),c=1;2 in a?c=Z(a[2]):w==y&x>u&&(c=r,r=1);return r<1|c<1?E(0):r>y-w+1|c>x-u+1?E(3):C(u+c-1,w+r-1)},
MATCH:a=>{A(a,2,3);let v=D(a[0]),[u,w,x=u,y=w]=rq(a[1]);v==null&&E(2);return w!=y&u!=x?E(2):lk(v,sn([u,w,x,y]),2 in a?sg(Z(a[2])):1)+1},
CONCAT:a=>a.flatMap(x=>x?.pop?sn(x):x).map(v=>S(ok(v))).join(''),
LEFT:a=>sd(a,1),RIGHT:a=>sd(a),LEN:a=>(A(a,1),S(a[0]).length),
DATE:a=>{A(a,3);let[y,m,d]=a.map(Z);return y<1900|y>9999?E(1):ds(Date.UTC(y,m-1,d)/U+K)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)},
ev=ts=>{
let i=0,op=v=>ts[i]?.[5]==v,
sk=m=>{for(let d=0;ts[i]&&(d||!m.includes(ts[i][5]));i++)d+=op('(')-op(')')},
p=(t=ts[i++])=>t[1]?+t[1]:t[2]?t[2].slice(1,-1).replace(/""/g,'"'):t[3]?R(t[3]):t[4]?(()=>{
let w=t[4].toUpperCase(),a=[],n=0,s0
if(!op('('))return w=='TRUE'||(w=='FALSE'?!1:E(5))
i++
if(w=='IF'){let c=op(')')?E(0):B(x()),v;op(',')?i++:E(0);c?(v=D(x()),op(',')&&(i++,sk(',)'))):(sk(',)'),v=op(',')?(i++,D(x())):!1);return op(')')?(i++,v):E(0)}
if(w=='COUNT'){for(;!op(')');op(',')&&i++)try{let v=x(s0=i);v?.pop?sn(v).map(z=>z===+z&&n++):v!=null&&(N(v),n++)}catch{i=s0;sk(',)')}return i++,n}
for(w=FN[w]||E(5);!op(')');op(',')&&i++)a.push(x())
return i++,w(a)})():(t=x(),i++,t),
u=(o=ts[i]?.[5])=>o=='+'?(i++,D(u())):o=='-'?(i++,o=N(u()),o?-o:0):p(),
c=()=>{let a=u();for(;op('%');i++)a=N(a)/100;return a},
x=['= <> < > <= >=','&','+ -','* /','^'].reduceRight((n,o)=>()=>{
let a=n(),k,l,r
for(;o.split(' ').includes(k=ts[i]?.[5]);)i++,a=k=='&'?S(a)+S(n()):'=<>'.includes(k[0])?(l=cm(D(a),D(n())),k=='<>'?!!l:k.includes(l<0?'<':l>0?'>':'=')):fi((l=N(a),r=N(n()),k=='/'?r?l/r:E(4):k=='^'?!l&!r?E(1):!l&r<0?E(4):l**r:k=='+'?l+r:k=='-'?l-r:l*r))
return a},c)
return x()}
for(let l of F.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n'))if(l){
let[f,s]=l.split(/\t(.*)/),[c,r]=P(f),x={f,c,r}
s[0]=='='?(x.t=[...s.slice(1).matchAll(TK)],fs.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'||(s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s)
M[r*32+c]=x}
fs.map(f=>f.d=f.t.flatMap(t=>t[3]?sn(R(t[3]),1).filter(x=>x?.t):[]))
fs.map(f=>{let v=new Set,q=[...f.d];for(let w of q)if(w==f)return f.v={e:ER[6]};else v.has(w)||q.push(...v.add(w)&&w.d)})
F.mkdirSync(O+'/'+d,{recursive:!0})
F.writeFileSync(O+'/'+d+'/values.txt',fs.map(f=>`${f.f}\t${(f=cv(f.c,f.r))?.e||(f===''+f?JSON.stringify(f):f===!!f?S(f):f||0)}\n`).join(''))}
