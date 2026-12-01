import*as F from'fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
ER='#VALUE! #NUM! #N/A #REF! #DIV/0! #NAME? #CIRC!'.split(' '),
{min:mn,max:mx,trunc:tr,floor:fl,sign:sg}=Math,
P=s=>[s.charCodeAt(0)-64,+s.slice(1)],
E=i=>{throw{e:ER[i]}},
ok=v=>{if(v?.e)throw v;return v},
fi=x=>isFinite(x)?x:E(1),
ds=s=>s<61||s>2958465?E(1):s,
A=(a,l,h=l)=>{if(a.length<l||a.length>h)E(0)}
function pa(s){
let ts=[...s.matchAll(TK)],i=0,op=v=>ts[i]?.[5]==v,
p=()=>{
let t=ts[i++]
if(t[1])return[0,+t[1]]
if(t[2])return[0,t[2].slice(1,-1).replace(/""/g,'"')]
if(t[3]){let[c,r,d,b]=t[3].replace(/\$/g,'').split(':').flatMap(P);return d?[2,mn(c,d),mn(r,b),mx(c,d),mx(r,b)]:[1,c,r]}
if(t[4]){let w=t[4].toUpperCase();if(op('(')){let a=[];for(i++;!op(')');op(',')&&i++)a.push(x());return i++,[6,w,a]}return w=='TRUE'?[0,!0]:w=='FALSE'?[0,!1]:[3]}
let v=x();return i++,v
},
u=()=>op('-')||op('+')?[4,ts[i++][5],u()]:p(),
c=()=>{let a=u();for(;op('%');i++)a=[5,a];return a},
x=['= <> < > <= >=','&','+ -','* /','^'].reduceRight((n,o)=>()=>{let a=n();for(;ts[i]&&o.split(' ').includes(ts[i][5]);)a=[7,ts[i++][5],a,n()];return a},c)
return x()
}
function sv(txt){
let M={},fs=[],g
for(let l of txt.split('\n'))if(l){
let t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),[c,r]=P(ref),x={ref,c,r}
s[0]=='='?(x.a=pa(s.slice(1)),fs.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
M[r*32+c]=x
}
let wk=(n,o)=>n[0]==1?(g=M[n[2]*32+n[1]])?.a&&o.add(g):n[0]==2?fs.map(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&o.add(g)):n.map?.(x=>x?.map&&wk(x,o))
fs.map(f=>wk(f.a,f.d=new Set))
fs.map(f=>{let v=new Set,q=[...f.d];for(let w of q)if(w==f)return f.v={e:ER[6]};else v.has(w)||(v.add(w),q.push(...w.d))})
let cv=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(!x.a||'v'in x)return x.v;try{x.v=e(x.a)??0}catch(z){x.v=z}return x.v},
N=v=>v===+v?v:v==null?0:v===!!v?+v:(v=NR.exec(v))?+v[1]/(v[2]?100:1):E(0),
S=v=>v==null?'':v===''+v?v:v===!!v?(v?'TRUE':'FALSE'):v?''+ +v.toPrecision(15):'0',
B=v=>v===!!v?v:v==null?!1:v===+v?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(0),
Z=n=>tr(N(e(n))),
rk=v=>v===+v?0:v===''+v?1:2,
cm=(a,b)=>{
if(a==null&&b==null)return 0
let d=x=>x===+x?0:x===''+x?'':!1
a==null&&(a=d(b));b==null&&(b=d(a))
let ra=rk(a),rb=rk(b)
return ra-rb||(ra==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))
},
rq=(n,f)=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:f?E(0):0,
sn=([u,w,x,y])=>{let o=[];for(let r=w;r<=y;r++)for(let c=u;c<=x;c++)o.push(cv(c,r));return o},
ns=a=>{let o=[];for(let x of a){let q=rq(x);if(q)for(let v of sn(q))ok(v),v===+v&&o.push(v);else o.push(N(e(x)))}return o},
sm=x=>x.reduce((p,q)=>p+q,0),
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x.e||rk(x)!=rk(v))continue;let o=cm(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
sd=(a,lf)=>{A(a,1,2);let t=S(e(a[0])),n=a[1]?Z(a[1]):1;return n<0?E(0):lf?t.slice(0,n):n?t.slice(-n):''},
dp=(a,k)=>(A(a,1),+new Date((ds(fl(N(e(a[0]))))-25569)*864e5).toISOString().split(/\D/)[k]),
FN={__proto__:null,
SUM:a=>fi(sm(ns(a))),
AVERAGE:a=>{let x=ns(a);return x.length?fi(sm(x)/x.length):E(4)},
MIN:a=>{let x=ns(a);return x.length?mn(...x):0},
MAX:a=>{let x=ns(a);return x.length?mx(...x):0},
COUNT:a=>{let n=0,q,v;for(let x of a)if(q=rq(x))for(v of sn(q))v===+v&&n++;else try{v=e(x);(v===+v||v===!!v||(v===''+v&&NR.test(v)))&&n++}catch{}return n},
IF:a=>(A(a,2,3),B(e(a[0]))?e(a[1]):a[2]?e(a[2]):!1),
VLOOKUP:a=>{A(a,3,4);let v=e(a[0]),[u,w,x,y]=rq(a[1],1),c=Z(a[2]),p=a[3]?B(e(a[3])):1,k;v==null&&E(2);return c<1?E(0):c>x-u+1?E(3):(k=lk(v,sn([u,w,u,y]),p?1:0))<0?E(2):ok(cv(u+c-1,w+k))},
INDEX:a=>{A(a,2,3);let[u,w,x,y]=rq(a[0],1),r=Z(a[1]),c=1;a[2]?c=Z(a[2]):w==y&&x>u&&(c=r,r=1);return r<1||c<1?E(0):r>y-w+1||c>x-u+1?E(3):ok(cv(u+c-1,w+r-1))},
MATCH:a=>{A(a,2,3);let v=e(a[0]),[u,w,x,y]=rq(a[1],1),t=a[2]?sg(Z(a[2])):1,k;v==null&&E(2);return w!=y&&u!=x?E(2):(k=lk(v,sn([u,w,x,y]),t))<0?E(2):k+1},
CONCAT:a=>{let s='',q;for(let x of a)for(let v of(q=rq(x))?sn(q):[e(x)])s+=S(ok(v));return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>(A(a,1),S(e(a[0])).length),
DATE:a=>{A(a,3);let[y,m,d]=a.map(Z);return y<1900||y>9999?E(1):ds(Date.UTC(y,m-1,d)/864e5+25569)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)
}
function e(n){
let k=n[0],o=n[1],x,y
if(!k)return o;if(k==1)return ok(cv(o,n[2]));if(k==2)E(0);if(k==3)E(5)
if(k==4)return x=e(n[2]),o=='+'?x:(x=N(x),x?-x:0)
if(k==5)return N(e(o))/100
if(k==6)return(FN[o]||(()=>E(5)))(n[2])
if(o=='&')return S(e(n[2]))+S(e(n[3]))
if('=<>'.includes(o[0]))return x=cm(e(n[2]),e(n[3])),o=='<>'?!!x:o.includes(x<0?'<':x>0?'>':'=')
x=N(e(n[2]));y=N(e(n[3]))
if(o=='/')return y?fi(x/y):E(4)
if(o=='^')return!x&&!y?E(1):!x&&y<0?E(4):fi(x**y)
return fi(o=='+'?x+y:o=='-'?x-y:x*y)
}
let fm=v=>v?.e||(v==null?'0':v===''+v?JSON.stringify(v):v===!!v?S(v):''+(v||0))
return fs.map(f=>`${f.ref}\t${fm(cv(f.c,f.r))}\n`).join('')
}
for(let d of F.readdirSync(I).sort())F.mkdirSync(O+'/'+d,{recursive:!0}),F.writeFileSync(O+'/'+d+'/values.txt',sv(F.readFileSync(I+'/'+d+'/workbook.txt','utf8')))
