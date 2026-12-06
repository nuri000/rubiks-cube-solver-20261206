import{readdirSync as rd,readFileSync as rf,writeFileSync as wf,mkdirSync as mkd}from'node:fs';
let nw=()=>performance.now(),T0=nw(),V=Math.imul,mn=Math.min,H=0x9e3779b1,K=40320,W=2187,N1=64430,N2=2768,CG=(N2*W+1)>>1,E=1<<17,GM=E-1,F='URFDLB',
WM=new WebAssembly.Memory({initial:928}),MB=WM.buffer,I16=Int16Array,U8=Uint8Array,U16=Uint16Array,I32=Int32Array,A=(n=40)=>new U8(n),B=n=>new U16(n),D=n=>new I32(n),mo=0,
al=(C,n)=>{let b=C.BYTES_PER_ELEMENT;mo=(mo+b-1)&~(b-1);let v=new C(MB,mo,n);mo+=n*b;return v;},
a8=n=>al(U8,n),a16=n=>al(U16,n),a32=n=>al(I32,n),H0=a32(16),
hx=s=>[...s].map(c=>+('0x'+c)),dc=s=>[...s].map(c=>c.charCodeAt(0)-48),ws=s=>s.split(' '),
FC=ws('0123 3740 0451 4765 1562 2673').map(hx),FE=ws('0123 0b48 1859 4765 296a 3a7b').map(hx),
CF=dc('89D6BV0T_2];MJ?K\\HQeZSAc'),EF=dc('5:7C3U1^P@LIN[RdG<EYbW`>'),
CC=ws('URF UFL ULB UBR DFR DLF DBL DRB'),EC=ws('UR UF UL UB DR DF DL DB FR FL BL BR'),
mk=(c=A())=>{for(let i=0;i<12;i++){if(i<8)c[i]=i;c[16+i]=i;}return c;},
P=(a,b,o=A())=>{for(let i=0,f,x;i<12;i++){if(i<8)f=b[i],x=a[8+f]+b[8+i],o[i]=a[f],o[8+i]=x>2?x-3:x;f=b[16+i];o[16+i]=a[16+f];o[28+i]=a[28+f]^b[28+i];}return o;},
iv=(a,o=A())=>{for(let i=0,p,x;i<12;i++){if(i<8)p=a[i],x=a[8+i],o[p]=i,o[8+p]=x?3-x:0;p=a[16+i];o[16+p]=i;o[28+p]=a[28+i];}return o;},
eq=(a,b)=>a.every((v,i)=>v==b[i]),
pr=s=>{let c=A(),i=0;for(;i<8;i++){let o=0,g=j=>s[CF[i*3+(o+j)%3]];while(!'UD'.includes(g(0)))o++;c[i]=CC.indexOf(g(0)+g(1)+g(2));c[8+i]=o;}for(i=0;i<12;i++){let a=s[EF[i*2]],b=s[EF[i*2+1]],j=EC.indexOf(a+b);c[16+i]=j<0?(c[28+i]=1,EC.indexOf(b+a)):j;}return c;},
M=[],G1=[0,1,2,4,7,9,10,11,13,16],mY=(p,e,o,k)=>{let c=A();c.set(hx(p));if(k)c.set(hx(k),8);c.set(hx(e),16);if(o)c.set(hx(o),28);return c;},
S=[],SI=A(16),SM=a8(256),SR=a8(256),MF=a8(720),F0=a8(24),F1=a8(24),i,j,m,s,u,v,h,t,b;
for(i=0;i<6;i++){let q=mk(),c=FC[i],e=FE[i];F0.set(c,i*4);F1.set(e,i*4);for(j=0;j<4;j++){q[c[j]]=c[(j+3)&3];if(i%3)q[8+c[j]]=j&1?2:1;q[16+e[j]]=e[(j+3)&3];if(i%3==2)q[28+e[j]]=1;}h=P(q,q);M.push(q,h,P(h,q));}
for(i=0;i<18;i++)MF.set(M[i],i*40),M[i]=MF.subarray(i*40,i*40+40);
{let f=mY('54761032','6547210398ba'),u0=mY('30127456','30127456b89a','000000001111'),l=mY('10325476','2103654798ba'),a=mk();
for(i=0;i<2;i++,a=P(a,f))for(j=0,b=a;j<4;j++,b=P(b,u0))for(m=0,t=b;m<2;m++,t=P(t,l))S[(i<<3)|(j<<1)|m]=t;
for(i=0;i<16;i++)for(j=0;j<16;j++){let p=P(S[i],S[j]),k=S.findIndex(x=>eq(x,p));SM[(i<<4)|j]=k;if(!k)SI[i]=j;}
for(i=0;i<16;i++)for(j=0;j<16;j++)SR[(i<<4)|j]=SM[(j<<4)|SI[i]];}
let cS=(s,c,o=A())=>{let a=S[s],b=S[SI[s]],m=s&1,i=0,f,x;for(;i<12;i++){if(i<8)f=b[i],x=c[8+f],o[i]=a[c[f]],o[8+i]=m?x?3-x:0:x;f=b[16+i];o[16+i]=a[16+c[16+f]];o[28+i]=a[28+c[16+f]]^c[28+f]^b[28+i];}return o;},
AC=[mk(),mY('03741265','80b492a61375','111111110000','21211212'),A()];P(AC[1],AC[1],AC[2]);
let cA=(a,c)=>a?P(P(AC[a],c),AC[3-a]):c,SV=A(288),AV=A(54);
{let t=A(),f=c=>M.findIndex(x=>eq(x,c));for(s=0;s<16;s++)for(m=0;m<18;m++)SV[s*18+m]=f(cS(s,M[m],t));for(i=0;i<3;i++)for(m=0;m<18;m++)AV[i*18+m]=f(cA(i,M[m]));}
let mS=al(I16,4096),C=(n,k)=>{let r=1,i=0;for(;i<k;i++)r=r*(n-i)/(i+1);return r;},
gX=(c,o,n,b)=>{let x=0,i=0;for(;i<n;i++)x=x*b+c[o+i];return x;},
sX=(c,o,n,b,x)=>{let p=0,i=n;for(;i--;){let v=x%b;c[o+i]=v;p+=v;x=x/b|0;}c[o+n]=(b-p%b)%b;},
gS=c=>{let s=0,k=4,i=11;for(;i>=0&&k;i--)c[16+i]>7?k--:s+=C(i,k-1);return s;},
sS=(c,x)=>{for(let k=4,u=0,s=8,i=11;i>=0;i--)k&&x>=C(i,k-1)?(x-=C(i,k-1),c[16+i]=u++):k?(c[16+i]=s++,k--):c[16+i]=u++;},
gP=(a,o,n)=>{let r=0,i=0;for(;i<n-1;i++){let c=0,v=a[o+i];for(let j=i+1;j<n;j++)if(a[o+j]<v)c++;r=(r+c)*(n-1-i);}return r;},
sP=(a,o,n,r,b=0)=>{for(let v=(1<<n)-1,f=n>4?5040:6,i=0;i<n;i++){let q=r/f|0;r-=q*f;if(i<n-1)f=f/(n-1-i)|0;for(let t=0,u=0;u<n;u++)if(v&(1<<u)){if(t==q){a[o+i]=b+u;v^=1<<u;break;}t++;}}},
fM=B(36864),tM=a16(39366),sM=B(8910),U=a16(K*18),cM=B(K*10),R=a16(K*18),L2=a8(4),
eM=B(K*10),zM=A(240),T=a16(W*16),cC=B(K*16),eC=B(K*16),zC=A(384),tD=a8(W),
fR=a32(1013760).fill(-1),fT=a32(N1*18),fD=a8(N1),b4=a32(1<<10),b5=a32(1<<13),b6=a32(1<<16),b7=a32(1<<19),l8=a32((N1*W+31)>>>5),l9=a32((N1*W+31)>>>5),
pC=A(K*24),pE=A(K*24),pM=A(K),cR=a32(K).fill(-1),gA=a8(CG*3),c1=a32(N2*18),cs=a16(N2),TB=a16(W),ng=a8(8),VM=a8(126),VL=a8(7),Q=a8(18),VS=a8(2016),gK=new Float64Array(E),gV=A(E);
L2.set([4,7,13,16]);ng.set([3,5,6,8,12,14,15,17]);
for(m=0;m<18;m++)Q[m]=m/3|0;
for(i=0;i<7;i++){let n=0;for(m=0;m<18;m++){let f=Q[m];if(i<6&&(f==i||f==i-3))continue;VM[i*18+n++]=m;}VL[i]=n;for(s=0;s<16;s++)for(j=0;j<n;j++)VS[(s*7+i)*18+j]=SV[s*18+VM[i*18+j]];}
function init(){
let c=mk(),d=A(),sC=B(7920),sx=B(7920),fP=B(32768);
for(i=0;i<495;i++){sS(c,i);for(j=b=0;j<12;j++)if(c[16+j]>7)b|=1<<j;mS[b]=i;for(m=0;m<18;m++)sM[i*18+m]=gS(P(c,M[m],d));for(s=0;s<16;s++)cS(s,c,d),sC[i*16+s]=gS(d),sx[i*16+s]=gX(d,28,11,2);}
c=mk();for(i=0;i<2048;i++){sX(c,28,11,2,i);for(m=0;m<18;m++)fM[i*18+m]=gX(P(c,M[m],d),28,11,2);for(s=0;s<16;s++)fP[i*16+s]=gX(cS(s,c,d),28,11,2)^sx[s];}
c=mk();for(i=0;i<W;i++){sX(c,8,7,3,i);for(m=0;m<18;m++)tM[i*18+m]=gX(P(c,M[m],d),8,7,3)<<4;for(s=0;s<16;s++)T[(i<<4)|s]=gX(cS(s,c,d),8,7,3);}
let b1=(w,mv,n)=>{w.fill(255);w[0]=0;let q=B(n);for(h=0,t=1;h<t;){u=q[h++];let x=w[u]+1;for(m=0,b=u*18;m<18;m++)if(w[v=mv[b+m]>>4]>254)w[v]=x,q[t++]=v;}},
ob=(n,r,q,w,fn)=>{for(let k=0,i=0;i<n;i++){if(r[i]+1)continue;q[k]=i;let f=0;for(s=0;s<16;s++){let z=fn(i,s);if(z==i)f|=1<<s;if(r[z]<0)r[z]=(k<<4)|SI[s];}w[k++]=f;}};
b1(tD,tM,W);
let f0=D(N1),fS=B(N1);
ob(1013760,fR,f0,fS,(i,s)=>(sC[(i>>11)*16+s]<<11)|(fP[(i&2047)*16+s]^sx[(i>>11)*16+s]));
for(i=0;i<N1;i++)for(let r=f0[i],a=r>>11,e=r&2047,m=0;m<18;m++)fT[i*18+m]=fR[(sM[a*18+m]<<11)|fM[e*18+m]];
b1(fD,fT,N1);
let mP=(i,d)=>{l8[i>>>5]|=1<<i;if(d<8){let x=V(i,H),m=(1<<x)|(1<<(x>>>5))|(1<<(x>>>10));b7[x>>>13]|=m;if(d<7){b6[x>>>16]|=m;if(d<6){b5[x>>>19]|=m;if(d<5)b4[x>>>22]|=m;}}}},nx=D(12e5);mP(0,0);
for(let fr=[0],dp=0;dp<8;dp++){let nd=dp+1,s0=dp<7,nl=0,ad=(a,e)=>{let x=a*W+e;if(l8[x>>>5]&(1<<x))return 0;mP(x,nd);if(s0)nx[nl++]=(a<<12)|e;return 1;};
for(i=0;i<fr.length;i++)for(let q=fr[i],cb=(q>>>12)*18,o=(q&4095)*18,m=0;m<18;m++){let f=fT[cb+m],a=f>>4,e=T[tM[o+m]|(f&15)];if(ad(a,e)){let sf=fS[a];if(sf-1)for(let k=1;k<16;k++)if(sf&(1<<k))ad(a,T[(e<<4)|k]);}}
if(s0)fr=nx.slice(0,nl);}
let p8=A(8),q8=A(8),r8=(a,b,o)=>{for(let k=0;k<8;k++)q8[k]=a[b[o+k]];return gP(q8,0,8);},qC=(a,b,o)=>{for(let k=0;k<8;k++)q8[k]=a[o+p8[b[o+k]]];return gP(q8,0,8);};
for(i=0;i<K;i++){sP(p8,0,8,i);let a=i*18,b=i*10,e=i*16;
for(m=0;m<18;m++)U[a+m]=r8(p8,M[m],0),R[m*K+i]=r8(M[m],p8,0);
for(j=0;j<10;j++)cM[b+j]=U[a+G1[j]],eM[b+j]=r8(p8,M[G1[j]],16);
for(s=0;s<16;s++)cC[e+s]=qC(S[s],S[SI[s]],0),eC[e+s]=qC(S[s],S[SI[s]],16);}
c=mk();for(i=0;i<24;i++){sP(c,24,4,i,8);for(j=0;j<10;j++)zM[i*10+j]=gP(P(c,M[G1[j]],d),24,4);for(s=0;s<16;s++)zC[i*16+s]=gP(cS(s,c,d),24,4);}
let b2=(tb,mv)=>{tb.fill(255);tb[0]=0;let q=D(K*24);for(h=0,t=1;h<t;){let st=q[h++],p=st>>>5,o=st&31,x=tb[p*24+o]+1;for(j=0;j<10;j++){let a=mv[p*10+j],e=zM[o*10+j],y=a*24+e;if(tb[y]>254)tb[y]=x,q[t++]=(a<<5)|e;}}};
b2(pC,cM);b2(pE,eM);
for(i=0;i<K;i++){for(j=0,m=255,b=i*24;j<24;j++)if(pC[b+j]<m)m=pC[b+j];pM[i]=m;}
let c0=B(N2),tG=new U8(MB,l9.byteOffset,N2*W);
ob(K,cR,c0,cs,(i,s)=>cC[i*16+s]);
for(i=0;i<N2;i++)for(m=0;m<18;m++)c1[i*18+m]=cR[U[c0[i]*18+m]];
for(i=0;i<K;i++)cR[i]=(((cR[i]>>4)*W)<<4)|(cR[i]&15);
for(let k=2;k<5;k++){tG.fill(9);for(i=0;i<N2;i++)if(pM[c0[i]]<=k)tG[i*W]=0;wCG(k<4?7:6);let o=(k-2)*CG;for(i=0;i<CG;i++)gA[o+i]=tG[i<<1]|(tG[(i<<1)|1]<<4);}
l9.fill(0);wL9();gh(gk(0,0,0)+1,0);
for(let fc=[0],fe=[0],nc=B(8192),ne=D(8192),d=0;d<7;d++){let x=d+1,s0=d<6,nl=0;
for(i=0;i<fc.length;i++)for(let a=fc[i]*10,e0=fe[i],b=(e0>>5)*10,o=(e0&31)*10,j=0;j<10;j++){let cp=cM[a+j],ep=eM[b+j],sl=zM[o+j];if(gh(gk(cp,ep,sl)+1,x)&&s0)nc[nl]=cp,ne[nl++]=(ep<<5)|sl;}
if(s0)fc=nc.slice(0,nl),fe=ne.slice(0,nl);}
}
let gk=(c,e,s)=>{let r=1e15,m=K;for(let i=0;i<16;i++){let v=cC[c*16+i];if(v<=m){let k=(v*K+eC[e*16+i])*24+zC[s*16+i];if(v<m||k<r)m=v,r=k;}}return r;},
gh=(k,d=-1)=>{let l=k>>>0,h=(V(l^(k/2**32|0),H)^V(l>>>16,0x85ebca77))>>>0;h^=h>>>15;h=V(h,0x2c1b3c6d)>>>0;for(let i=(h^(h>>>12))&GM;;i=(i+1)&GM){let v=gK[i];if(v==k)return d<0?gV[i]:0;if(!v)return d<0?-1:(gK[i]=k,gV[i]=d,1);}},
gl=(c,e,s)=>gh(gk(c,e,s)+1),
gr=(c,e,s,d)=>{let r=[];for(;d;d--)for(let j=0;j<10;j++){let a=cM[c*10+j],b=eM[e*10+j],o=zM[s*10+j];if(gl(a,b,o)==d-1){r.push(G1[j]);c=a;e=b;s=o;break;}}return r;},
sp=a=>{let s=[];for(let u of a){while(s.length){let p=s.at(-1),x=Q[p],y=Q[u];if(x==y){let q=(p%3+u%3+2)&3;s.pop();if(!q){u=-1;break;}u=x*3+q-1;}else if(s.length>1&&x%3==y%3&&Q[s.at(-2)]==y){let d=s.pop(),v=s.pop(),q=(v%3+u%3+2)&3;if(q)s.push(y*3+q-1);u=d;}else break;}if(u>=0)s.push(u);}return s;},
pp=A(24),pn=0;
function p2(c,e,s,r,l,d,n){
if(r<8){let v=gl(c,e,s);return v>=0&&v<=r?[...pp.subarray(0,d),...gr(c,e,s,v)]:0;}
if(++pn>n||pC[c*24+s]>r||pE[e*24+s]>r)return 0;
for(let j=0;j<10;j++){let m=G1[j],f=Q[m];if(f==l||(l>=0&&f==l-3))continue;pp[d]=m;let x=p2(cM[c*10+j],eM[e*10+j],zM[s*10+j],r-1,f,d+1,n);if(x||pn>n)return x;}
return 0;
}
let s2=(c,e,s,m,l,n)=>{
if(m<0)return 0;let a=pC[c*24+s],b=pE[e*24+s];if(a>m||b>m)return 0;
let d=gl(c,e,s);if(d>=0)return d<=m?gr(c,e,s,d):0;if(m<8)return 0;
pn=0;for(let k=Math.max(8,a,b);k<=m;k++){let x=p2(c,e,s,k,l,0,n);if(x||pn>n)return x;}return 0;
},
um=(p,n,q,b,k,w)=>{let o=(w%3?3-w%3:0)*18,r=[...p.subarray(0,n),...q,...[...b.subarray(0,k)].reverse()].map(x=>AV[o+x]);return sp(w>2?r.reverse().map(x=>x-x%3+2-x%3):r);},
Z,cW=0,cF=-1,X=0,ce=()=>(H0[2]=H0[0]+E,nw()-T0>=55000?(X=1,H0[1]=0,1):0),
tA=A(),tB=A(),pP=a8(16),bR=a8(8),J=a8(320);
function ch(n,p,l,m){
let b=H0[4],t=b+n,a=cF>=0?cF:t<9?3:t<11?11-t:0,k=mn(Z.l-1-t,7+a);if(k<0)return;
let u=(m&1)&&pM[p]<=k,q=(m&2)?R[H0[7]+p]:0,v=(m&2)&&pM[q]<=k;if(!u&&!v)return;
let eS=J.subarray(b*40,b*40+40),eD=tA,z=a?a<2?12:a<3?120:600:0;
for(let j=0;j<n;j++){let x=M[pP[j]];for(let i=16;i<28;i++)eD[i]=eS[16+x[i]];eS=eD;eD=eS==tA?tB:tA;}
let tr=(c,es,w)=>{let s=gP(es,24,4);if(pC[c*24+s]>k)return;let e=gP(es,16,8);if(pE[e*24+s]>k)return;let o=s2(c,e,s,k,n?l:-1,z);if(o){if(w>=0)bR[b-1]=w+2;let r=um(pP,n,o,bR,b,cW);if(r.length<Z.l)Z.b=r,Z.l=r.length,H0[3]=Z.l-1-b;if(w>=0)bR[b-1]=w;k=mn(Z.l-1-t,7+a);}};
if(u)tr(p,eS,-1);
if(v&&k>=0){let w=bR[b-1],y=M[w+1];for(let i=16;i<28;i++)eD[i]=y[16+eS[i]];tr(q,eD,w);}
}
let NW=a8(4),eP=a8(12),cP=a8(8),FB=a16(12),TD=al(I16,48);
NW.set([3,6,12,15]);
for(i=0;i<11;i++)FB[i]=1024>>i;
for(s=0,b=729;s<7;s++,b/=3)for(i=1;i<3;i++)for(j=0;j<3;j++)TD[(i-1)*24+s*3+j]=((j+i)%3-j)*b;
let bW=()=>{
let uv=n=>{let r=[];do{let b=n&127;n>>>=7;r.push(n?b|128:b);}while(n);return r;},
sv=n=>{n|=0;let r=[];for(;;){let b=n&127;n>>=7;if((!n&&!(b&64))||(n==-1&&(b&64)))return r.push(b),r;r.push(b|128);}},
vc=a=>[...uv(a.length),...a.flat()],sc=(i,b)=>[i,...uv(b.length),...b],st=s=>[1,s.charCodeAt(0)],I=127,
MK='G894567CSTRUMFXdfsvlqVprJecmknNLabD12Bg',MV=[gA,l8,l9,b4,b5,b6,b7,cR,SR,T,R,U,tM,fT,fR,tD,fD,SM,VM,VL,Q,VS,pP,bR,J,eP,cP,MF,F0,F1,NW,L2,mS,FB,TD,c1,cs,TB,ng],
CN={H,W,K,CG,N1,N2},OS='BL?:;RSz=!<>_~+-*%&|^()/',OB=[2,3,4,5,11,15,27,69,70,71,72,74,76,78,106,107,108,112,113,114,115,116,117,118],
LM={g:32,s:33,t:34,j:12,k:13,c:16},MM={d:[40,2],D:[65,2,116,40,2],a:[45,0],i:[46,1],E:[65,1,116,46,1],u:[47,1],U:[65,1,116,47,1],x:[54,2],p:[58,0],q:[59,1]},
mo0=k=>MV[MK.indexOf(k)].byteOffset,off=s=>{let[k,d]=s.split('+');return(k=='0'?0:mo0(k))+(d?+d:0);},
as=s=>{let o=[];for(let t of s.match(/[dDaiEuUxqp].(?:\+\d+)?|#-?\d+|#@.|#[A-Z][A-Z0-9]?|[gstnFM][0-9a-v]|[jkcrw]\d|\S/g)){
let c=t[0],r=t.slice(1),i=OS.indexOf(t),v=parseInt(r,36);
if(i>=0)o.push(OB[i],...(i<3?[64]:[]));
else if(LM[c])o.push(LM[c],v);
else if(MM[c])o.push(...MM[c],...uv(off(r)));
else if(c=='r')o.push(65,0,40,2,...uv(+r*4));
else if(c=='w')o.push(54,2,...uv(+r*4));
else if(c=='#')o.push(65,...sv(r[0]=='@'?mo0(r[1]):CN[r]??+r));
else if(c=='M')o.push(...as(`#1g${r}(#1g${r}#5/(|#1g${r}#10/(|`));
else if(c=='n')o.push(...as(`g${r}#1+s${r}j0`));
else o.push(...as(`#0s${r}BL`));
}return o;},
fn=(nl,s)=>{let b=[...(nl?[1,...uv(nl),I]:[0]),...as(s),11];return[...uv(b.length),...b];},
ggW='#0g8#2-#CG*g8#2<S#@G+#0g8gm<S',P1S='g0#18*s9g2#18*sag3#18*scg5#18*sdg1#7*g5+#18*seg5alsf',P1F='g9gi+DFto#4)sp',P1H='gp#W*gh+',
fG1=fn(2,`g0z?#0R;g0#5/D9#1g0(&z?#10R;g0#5/D8#1g0(&z?#9R;g0#H*s1M1s2`+[[13,7,8],[16,6,7],[19,5,6],[22,4,5]].map(([a,b,c])=>`g1#${a}/D${b}g2&g2!?#${c}R;`).join('')+'#1'),
cgC=(pe,m2)=>`${pe}DCt6#4)g2g3g6#15&|aS|UT+t7#1/g0+a0g7#1&#2(/#15&g5>?${m2?'#0R':'g4#2&t4z?#0R;'};`,
fCG=fn(2,`g4#1&?${cgC('g1',0)};g4#2=?${cgC('r7g1+UR',1)};g4`),
p1L=md=>`Fggggf~k1Bgegg+aVsi`+(md<2?`gagi+UMsngn#4/adgb>k0${P1F}gpafgb>k0go#15&sqgngq|UTsh`+(md==1?`${P1H}#H*soMostgogs/#2(gr+d0gt&gt!k0`:''):md<4?`${P1F}${md==2?'gpaf#6>k0':''}go#15&sqgagi+UMtngq|UTsh${P1H}#H*soMostgo#${md==2?16:13}/D${md==2?6:7}gt&gt!k0`:`${P1F}go#15&sqgagi+UMgq|UTsh`+(md<6?`${P1H}tt#5/D${md==4?8:9}#1gt(&zk0`:''))+`gpgh|zk0gdgg+avsogcgo+UUsu`+(md<4?`gl?glgugngkg7gbc3ttzk1:g7st;`:`g7st`)+`g6goppgpgq#4(g1|asghgugbgoaqg6#1+gtc4r0r1>g6g4+r3>|?R;`+(md<4?`r3gj!?r3tjg6-g4-s8${ggW}sl;`:'')+`;ng;;R`,
fP1=fn(23,`g4z?g0g2|z?g6g3g5#-1g5#6<Sg7c0;R;r3g6-g4-t8#0<?R;g4#1-tbz?#0r0#1+w0${P1S}Fggggf~k1Bgdgg+avth#3%#1=k0ghaq#3%zk0gegg+aVsigagi+UMk0g9gi+DF#4)k0g6ghppg6#1+gcgh+UUghaqg7c0g6#1+r3>?R;;ng;;R;#0r0#2+tow0gor1>?R;gor2~?c1?R;;${P1S}gb#8<?r3sjg1#4(sk#5#4gb#7<Ssm${ggW}slgb#4<?${p1L(0)};gb#6<?#22#19gb#4=Sss#@4#@5gb#4=Ssr${p1L(1)};gb#6=?${p1L(2)};${p1L(3)};gb#8=?${p1L(4)};gb#9=?${p1L(5)};${p1L(6)}`),
fP0=fn(1,`r3g4-t6#0<?R;g6#5<?g4#0>?g4#7#6g6#4<S_?#0g6#2-#CG*g6#2<S#@G+g3g2#4(g1#4(g5g4c3t5z?R;;;;g0g1g2g3g4#6#0g5c4`),
J3='g3g9+aJ',J4='g4g9+gegd+am',HK='gh#W*gk+',L9='F9g9#12~k1',RT='r0r1>?R;',
fDF=fn(20,`r0r1>r5r3>|?R;g0#40*t3#40+s4g0#1+r4=?#0s5#0s6#0s7g3#8+s8${L9}${J3}+16sagag9pega#7>?g5#1g9(|s5;g9#11<?g6#1(${J3}+28|s6;n9;;F9g9#8~k1${J3}g9pcg9#7<?g7#3*g8g9+aJ+s7;n9;;Fbgb#4~k1BgbaNtcaqsdg1#6<?gdg1=gdg1#3-=|k1;#0r0#1#2r6#7=S+w0r0r2~?c1?R;;g5seg6sf`+[0,1,2,3].map(i=>`gd#2(an+${i}aesage#1ga(^segb#1&?gfgaUb^sf;`).join('')+`geEa#11(gf|DXtg#4)shgg#15&sig7`+[0,1,2,3].map(i=>`gd#2(ak+${i}acta#3*g8ga+aJ+ED+${(i&1)*48}+`).join('')+`sjgj#4(gi|UTskr5slr6#7=?${HK}#H*sgMgsegg#13/D7ge&ge!k1gg#16/D6ge&ge!?#7glgl#7<Ssl;:r5#9<?${HK}c2tgr6>k2ggglgggl>Ssl:r5#9=?${HK}tg#5/D9#1gg(&z?r6#9=k4#10sl;;;;r6r3r6r3<Ssmglgm>k0gc#40*se${L9}g4g9+ge${J3}+16+am+16pJ+16n9;;g0gcpr#0gbaL#K*w7gc#K*g2+URsagls9BLg9gm>k1g9r3>k1ghgigkgag9#3c5${RT}n9;;;nb;;R;g1#18*s5g1als6Fbgbg6~k1g5gb+avtc#40*se${L9}g9#8<?${J3}sd${J4}pJgegd+am+8${J3}+8+sag4g9+ga#3-gaga#2>SpJ+8;${J3}+16sd${J4}+16pJ+16${J4}+28${J3}+28^pJ+28n9;;g0gcprg0#1+gcaqgc#K*g2+URc6${RT}nb;;`),
fCGW=fn(15,`F1g1g0~k1g1#1+s2#18#8g1Ss3F4g4#N2~k1Bg4#W*s5#0s6F7g7#W~k1g5g7+a9g1=?g6#1(g7#18*qBg6#1+s6;n7;;g6zk0F8g8g3~k1g8g8agg1Ss9g4#18*g9+D1ta#4)tbU2sdgb#W*sbga#15&scF7g7g6~k1g7UBg9+UMgc|UTsegbge+a9#8>?gbge+g2p9gd#1>?#1sfBLgf#16~k1gd#1gf(&?ge#4(gf|UTsagbga+a9#8>?gbga+g2p9;;nf;;;;n7;;n8;;;n4;;n1;;`),
fL9=fn(10,`F0g0#N1~k1Bg0#W*s1#0s2F3g3#W~k1g1g3+t9#5/D8t5z?g3#32g9#31&-+s3j1;g5#1g9(&?g2#1(g3#18*qBg2#1+s2;n3;;g2zk0F4g4#18~k1g0#18*g4+DFt5#4)#W*s6g5#15&s7F8g8g2~k1g6g8UBg4+UMg7|UT+t9#5/#2(t5g5d9#1g9(|x9n8;;n4;;;n0;;`),
ts=[[4,0],[0,1],[1,1],[6,1],[8,0],[6,0],[3,0],[1,0],[0,0]].map(([p,r])=>[96,p,...Array(p).fill(I),r,...Array(r).fill(I)]),
imps=[[...st('e'),...st('m'),2,0,...uv(928)],[...st('e'),...st('c'),0,0],[...st('e'),...st('t'),0,1]],
exps=[...'gpdcl'].map((c,i)=>[...st(c),0,[2,5,6,7,8][i]]),
bin=new U8([0,97,115,109,1,0,0,0,...sc(1,vc(ts)),...sc(2,vc(imps)),...sc(3,vc([[2],[3],[4],[5],[6],[7],[8]])),...sc(7,vc(exps)),...sc(10,vc([fG1,fCG,fP1,fP0,fDF,fCGW,fL9]))]);
return new WebAssembly.Instance(new WebAssembly.Module(bin),{e:{m:WM,c:ch,t:ce}}).exports;
},
rs=(z,v,b,a,e,f=-1)=>{
Z=z;cW=v;H0[4]=b;H0[5]=a;H0[6]=e;cF=f;H0[3]=z.l-1-b;if(a>H0[3])return;
let o=z.v[v];J.set(o);
if(!b){let q=fR[(gS(o)<<11)|gX(o,28,11,2)],c=q>>4,s=q&15,t=T[(gX(o,8,7,3)<<4)|s],h=wg1(c*W+t);if(h>e)return;let p=gP(o,0,8),y=mn(e,H0[3]);for(let d=h>a?h:a;d<=y&&d<=H0[3];d++){wp0(c,s,t,p,d,1);if(H0[0]>H0[1])return;}return;}
wdf(0,6,gP(o,0,8));
},
CP=[2e6,4e6,2e7,6e7,24e6],SH='00800990118022800aa0199033800bb11aa129911bb12aa1399144810cc11cc249923aa22bb255820dd259934aa31dd32cc33bb366740ee368831ee32dd33cc34bb35aa3',
TI=[60,90,110,120,35,60,95,105,25,52,85,95,20,45,78,92,0,0,35,65],
ev=(z,i,v,g)=>{let s=+('0x'+SH.slice(i*4,i*4+4));H0[1]=mn(g,H0[0]+CP[s&15]);rs(z,v,s>>12,(s>>8)&15,(s>>4)&15);};
function sv(cs){
let a=cs.map(o=>{let v=iv(o);return{o,v:[o,cA(1,o),cA(2,o),v,cA(1,v),cA(2,v)],b:0,l:25};});
H0[2]=1e9;for(let z of a){if(eq(z.o,mk())){z.b=[];z.l=0;continue;}H0[1]=H0[0]+3e5;for(let d=0;d<13&&!z.b;d++)for(let v=0;v<6&&!z.b;v++)rs(z,v,0,d,d,12);}
H0[2]=E;
for(i=0;i<15&&!X;i++){if(i==10&&nw()-T0>=44000){X=1;break;}for(let z of a){if(X||z.l<=(i<10?14:15))continue;for(let v=0;v<6&&!X;v++)ev(z,i,v,1e9);}}
let B0=180e6,C0=15e6,ns=D(a.length).fill(90),nc=C0;H0[0]=0;H0[2]=E;
while(H0[0]<B0&&!X){
if(H0[0]>=nc){while(H0[0]>=nc)nc+=C0;if(nw()-T0>=44000)break;}
let pk=-1,bp=-1e9;
for(i=0;i<a.length;i++){let u=ns[i],l=a[i].l;if(u>=204||l<16)continue;let j=u/6|0;if(j>28&&l<18)continue;let p=TI[(j<21?0:j<24?4:j<27?8:j<29?12:16)+(l>18?3:l-16)]*100-u;if(p>bp)bp=p,pk=i;}
if(pk<0)break;
let u=ns[pk]++;ev(a[pk],u/6|0,u%6,B0);
}
return a.map(s=>s.b||[]);
}
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',{g:wg1,p:wp0,d:wdf,c:wCG,l:wL9}=bW();
init();
let d0=rd(I).sort(),r0=sv(d0.map(d=>pr(rf(`${I}/${d}/cube.txt`,'utf8').trim())));
d0.map((d,i)=>{mkd(`${O}/${d}`,{recursive:true});wf(`${O}/${d}/solution.txt`,r0[i].map(m=>F[Q[m]]+['','2',"'"][m%3]).join(' ')+'\n');});
