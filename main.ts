import f from'node:fs';
const e=process.env,A=e.MAKEFUN_INPUT_DIR??'/input',B=e.MAKEFUN_OUTPUT_DIR??'/output';
const EC='#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',');
const y=c=>({e:EC[c]}),z=v=>v&&typeof v=='object';
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(z(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(!m)return y(1);const n=+m[1];return m[2]=='%'?n/100:n};
const T=v=>typeof v=='string'?v:v==null?'':z(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const U=v=>{if(typeof v=='boolean')return v;if(z(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const t=v.toUpperCase();return t=='TRUE'?true:t=='FALSE'?false:y(1)};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const d0=(v,t)=>v==null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const C=(a,b)=>{a=d0(a,b);b=d0(b,a);const x=R(a),w=R(b);if(x!=w)return x<w?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const W=x=>isFinite(x)?x:y(5);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let ts,i,dp;
const op=v=>ts[i]&&ts[i][5]==v;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5])){const t=ts[i++][5];a=['b',t,a,n()]}return a};
const prim=()=>{const t=ts[i++];
 if(t[1]!=null)return['l',+t[1]];
 if(t[2]!=null)return['l',t[2].slice(1,-1).replaceAll('""','"')];
 if(t[3]!=null){const s=t[3].replaceAll('$','').split(':'),a=at(s[0]),b=at(s[1]||s[0]),g=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),s[1]===undefined];dp.push(g);return g}
 if(t[4]!=null){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}i++;return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['m',w]}
 if(t[5]=='('){const e=cmp();i++;return e}};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
const pct=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const parse=s=>{ts=[];dp=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))ts.push(m);i=0;return cmp()};
let cells,circ;
const val=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return y(6);if(x.v!==undefined)return x.v;const w=E(x.ast);x.v=w===null?0:w;return x.v};
const Q=n=>n[0]=='g'?n:null;
const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of L(q)){if(z(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(E(n));if(z(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||z(x)||R(x)!=R(v))continue;const o=C(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const H=v=>z(v)?v:Math.trunc(v);
const g=(a,l,h)=>a.length<l||a.length>h;
const J=(a,left)=>{if(g(a,1,2))return y(1);const t=T(E(a[0]));if(z(t))return t;const n=a.length==2?H(N(E(a[1]))):1;if(z(n))return n;if(n<0)return y(1);return left?t.slice(0,n):n==0?'':t.slice(-n)};
const X=(a,k)=>{if(g(a,1,1))return y(1);let n=N(E(a[0]));if(z(n))return n;n=Math.floor(n);if(n<61||n>2958465)return y(5);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const O2=h=>a=>{const x=M(a);return x&&x.e?x:h(x)};
const F={__proto__:null,
 SUM:O2(x=>W(x.reduce((s,v)=>s+v,0))),
 AVERAGE:O2(x=>x.length?W(x.reduce((s,v)=>s+v,0)/x.length):y(0)),
 MIN:O2(x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
 MAX:O2(x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
 COUNT:a=>{let n=0;for(const t of a){const q=Q(t);if(q){for(const v of L(q))if(typeof v=='number')n++;continue}const v=E(t);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!z(N(v))))n++}return n},
 IF:a=>{if(g(a,2,3))return y(1);const c=U(E(a[0]));if(z(c))return c;if(c)return E(a[1]);return a.length==3?E(a[2]):false},
 VLOOKUP:a=>{if(g(a,3,4))return y(1);const v=E(a[0]);if(z(v))return v;if(v==null)return y(4);const q=Q(a[1]);if(!q)return y(1);const c=H(N(E(a[2])));if(z(c))return c;const p=a.length==4?U(E(a[3])):true;if(z(p))return p;if(c<1)return y(1);if(c>q[3]-q[1]+1)return y(2);const k=K(v,L(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return y(4);return val(q[1]+c-1,q[2]+k)},
 INDEX:a=>{if(g(a,2,3))return y(1);const q=Q(a[0]);if(!q)return y(1);let r=H(N(E(a[1]))),c=1;if(z(r))return r;if(a.length==3){c=H(N(E(a[2])));if(z(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return y(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return y(2);return val(q[1]+c-1,q[2]+r-1)},
 MATCH:a=>{if(g(a,2,3))return y(1);const v=E(a[0]);if(z(v))return v;if(v==null)return y(4);const q=Q(a[1]);if(!q)return y(1);let t=1;if(a.length==3){t=H(N(E(a[2])));if(z(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return y(4);const k=K(v,L(q),t);return k<0?y(4):k+1},
 CONCAT:a=>{let s='';for(const t of a){const q=Q(t);for(const v of q?L(q):[E(t)]){const x=T(v);if(z(x))return x;s+=x}}return s},
 LEFT:a=>J(a,1),RIGHT:a=>J(a,0),
 LEN:a=>{if(g(a,1,1))return y(1);const t=T(E(a[0]));return z(t)?t:t.length},
 DATE:a=>{if(g(a,3,3))return y(1);const p=[];for(const t of a){const x=H(N(E(t)));if(z(x))return x;p.push(x)}const[e,m,d]=p;if(e<1900||e>9999)return y(5);const n=new Date(0).setUTCFullYear(e,m-1,d)/864e5+25569;if(n<61||n>2958465)return y(5);return n},
 YEAR:a=>X(a,0),MONTH:a=>X(a,1),DAY:a=>X(a,2)};
const Y=(o,a,b)=>{
 if(o=='&'){const s=T(a);if(z(s))return s;const t=T(b);return z(t)?t:s+t}
 if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(z(a))return a;if(z(b))return b;const c=C(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
 const x=N(a);if(z(x))return x;const w=N(b);if(z(w))return w;
 if(o!='/'&&o!='^')return W(o=='+'?x+w:o=='-'?x-w:x*w);
 if(o=='/')return w==0?y(0):W(x/w);
 if(x==0&&w==0)return y(5);if(x==0&&w<0)return y(0);
 const p=x**w;return Number.isNaN(p)?y(5):W(p)};
const E=n=>{const k=n[0];
 if(k=='l')return n[1];
 if(k=='g')return n[5]?val(n[1],n[2]):y(1);
 if(k=='m')return y(3);
 if(k=='n'){const v=E(n[2]),x=N(v);return n[1]=='+'?v:z(x)?x:-x||0}
 if(k=='p'){const x=N(E(n[1]));return z(x)?x:x/100}
 if(k=='f'){const w=F[n[1]];return w===undefined?y(3):w(n[2])}
 return Y(n[1],E(n[2]),E(n[3]))};
const Z=v=>z(v)?v.e:v==null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='number'?''+(v||0):v?'TRUE':'FALSE';
const u=text=>{
 cells=new Map();const order=[];
 for(const line of text.split('\n').filter(Boolean)){
  const[ref,s]=line.split('\t'),x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1)};
  if(s[0]=='='){x.f=1;x.ast=parse(s.slice(1));x.dp=dp;order.push(x)}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cells.set(x.r*32+x.c,x)}
 const forms=[...cells.values()].filter(x=>x.f);
 const xp=(f,s)=>{for(const q of f.dp)for(const g of forms)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])s.push(g)};
 circ=new Set();
 for(const f of forms){const e=new Set(),s=[];xp(f,s);let c=false;while(s.length){const w=s.pop();if(w===f){c=true;break}if(!e.has(w)){e.add(w);xp(w,s)}}if(c)circ.add(f)}
 return order.map(x=>x.ref+'\t'+Z(val(x.c,x.r))+'\n').join('')};
for(const id of f.readdirSync(A)){const o=B+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',u(f.readFileSync(A+'/'+id+'/workbook.txt','utf8')))}
