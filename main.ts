import*as fs from'node:fs';
const nw=()=>performance.now(),T0=nw(),V=Math.imul,mn=Math.min,H=0x9e3779b1,K=40320,W=2187,N1=64430,N2=2768,CG=(N2*W+1)>>1,E=1<<17,GM=E-1,F='URFDLB',
WM=new WebAssembly.Memory({initial:928}),MB=WM.buffer;
let mo=0;
const al=(C,n)=>{let b=C.BYTES_PER_ELEMENT;mo=(mo+b-1)&~(b-1);let v=new C(MB,mo,n);mo+=n*b;return v;},
I16=Int16Array,U8=Uint8Array,U16=Uint16Array,I32=Int32Array,A=(n=40)=>new U8(n),B=n=>new U16(n),D=n=>new I32(n),
H32=al(I32,16),
hx=s=>[...s].map(c=>parseInt(c,16)),FC='0123 3740 0451 4765 1562 2673'.split(' ').map(hx),FE='0123 0b48 1859 4765 296a 3a7b'.split(' ').map(hx),
CF=[8,9,20,6,18,38,0,36,47,2,45,11,29,26,15,27,44,24,33,53,42,35,17,51],EF=[5,10,7,19,3,37,1,46,32,16,28,25,30,43,34,52,23,12,21,41,50,39,48,14],
CC='URF UFL ULB UBR DFR DLF DBL DRB'.split(' '),EC='UR UF UL UB DR DF DL DB FR FL BL BR'.split(' '),
mk=(c=A())=>{for(let i=0;i<12;i++){if(i<8)c[i]=i;c[16+i]=i;}return c;},
P=(a,b,o=A())=>{for(let i=0,f,x;i<12;i++){if(i<8){f=b[i];x=a[8+f]+b[8+i];o[i]=a[f];o[8+i]=x>2?x-3:x;}f=b[16+i];o[16+i]=a[16+f];o[28+i]=a[28+f]^b[28+i];}return o;},
iv=(a,o=A())=>{for(let i=0,p,x;i<12;i++){if(i<8){p=a[i];x=a[8+i];o[p]=i;o[8+p]=x?3-x:0;}p=a[16+i];o[16+p]=i;o[28+p]=a[28+i];}return o;},
iS=c=>c.every((v,i)=>v==(i<8?i:i>15&&i<28?i-16:0)),eq=(a,b)=>a.every((v,i)=>v==b[i]),
pr=s=>{let c=A(),i=0;for(;i<8;i++){let o=0,b=i*3,g=j=>s[CF[b+(o+j)%3]];while(!'UD'.includes(g(0)))o++;c[i]=CC.indexOf(g(0)+g(1)+g(2));c[8+i]=o;}for(i=0;i<12;i++){let a=s[EF[i*2]],b=s[EF[i*2+1]],j=EC.indexOf(a+b);c[16+i]=j<0?(c[28+i]=1,EC.indexOf(b+a)):j;}return c;},
M=[],G1=[0,1,2,4,7,9,10,11,13,16],mY=(p,e,o,k)=>{let c=A();c.set(hx(p));if(k)c.set(hx(k),8);c.set(hx(e),16);if(o)c.set(hx(o),28);return c;},
S=Array(16),SI=A(16),SM=al(U8,256),SR=al(U8,256),MF=al(U8,720),FCF=al(U8,24),FEF=al(U8,24);
for(let f=0;f<6;f++){let q=mk(),c=FC[f],e=FE[f];FCF.set(c,f*4);FEF.set(e,f*4);for(let i=0;i<4;i++){q[c[i]]=c[(i+3)&3];if(f%3)q[8+c[i]]=i&1?2:1;q[16+e[i]]=e[(i+3)&3];if(f%3==2)q[28+e[i]]=1;}let h=P(q,q);M.push(q,h,P(h,q));}
for(let i=0;i<18;i++){MF.set(M[i],i*40);M[i]=MF.subarray(i*40,i*40+40);}
{
let sF=mY('54761032','6547210398ba'),sU=mY('30127456','30127456b89a','000000001111'),sL=mY('10325476','2103654798ba'),cF=mk(),a,b,c,i,j;
for(a=0;a<2;a++){let cU=cF;for(b=0;b<4;b++){let cL=cU;for(c=0;c<2;c++){S[(a<<3)|(b<<1)|c]=cL;cL=P(cL,sL);}cU=P(cU,sU);}cF=P(cF,sF);}
for(i=0;i<16;i++)for(j=0;j<16;j++){let p=P(S[i],S[j]),k=S.findIndex(x=>eq(x,p));SM[(i<<4)|j]=k;if(!k)SI[i]=j;}
for(i=0;i<16;i++)for(j=0;j<16;j++)SR[(i<<4)|j]=SM[(j<<4)|SI[i]];
}
const cS=(s,c,o=A())=>{let a=S[s],b=S[SI[s]],m=s&1,i=0,f,x;for(;i<12;i++){if(i<8){f=b[i];x=c[8+f];o[i]=a[c[f]];o[8+i]=m?x?3-x:0:x;}f=b[16+i];o[16+i]=a[16+c[16+f]];o[28+i]=a[28+c[16+f]]^c[28+f]^b[28+i];}return o;},
AC=[mk(),mY('03741265','80b492a61375','111111110000','21211212'),A()];
P(AC[1],AC[1],AC[2]);
const cA=(a,c)=>a?P(P(AC[a],c),AC[3-a]):c,SV=A(288),AV=A(54);
{let t=A(),f=c=>M.findIndex(x=>eq(x,c));for(let s=0;s<16;s++)for(let m=0;m<18;m++)SV[s*18+m]=f(cS(s,M[m],t));for(let a=0;a<3;a++)for(let m=0;m<18;m++)AV[a*18+m]=f(cA(a,M[m]));}
const mS=al(I16,4096),C=(n,k)=>{let r=1,i=0;for(;i<k;i++)r=r*(n-i)/(i+1);return r;},
gX=(c,o,n,b)=>{let x=0,i=0;for(;i<n;i++)x=x*b+c[o+i];return x;},
sX=(c,o,n,b,x)=>{let p=0,i=n;for(;i--;){let v=x%b;c[o+i]=v;p+=v;x=(x/b)|0;}c[o+n]=(b-p%b)%b;},
gS=c=>{let s=0,k=4,i=11;for(;i>=0&&k;i--)if(c[16+i]>7)k--;else s+=C(i,k-1);return s;},
sS=(c,x)=>{let k=4,u=0,s=8,i=11;for(;i>=0;i--)if(k&&x>=C(i,k-1)){x-=C(i,k-1);c[16+i]=u++;}else if(k){c[16+i]=s++;k--;}else c[16+i]=u++;},
gP=(a,o,n)=>{let r=0,i=0;for(;i<n-1;i++){let c=0,v=a[o+i];for(let j=i+1;j<n;j++)if(a[o+j]<v)c++;r=(r+c)*(n-1-i);}return r;},
sP=(a,o,n,r,b=0)=>{let v=(1<<n)-1,f=n>4?5040:6;for(let i=0;i<n;i++){let q=(r/f)|0;r-=q*f;if(i<n-1)f=(f/(n-1-i))|0;for(let t=0,u=0;u<n;u++)if(v&(1<<u)){if(t==q){a[o+i]=b+u;v^=1<<u;break;}t++;}}},
fM=B(36864),tM=al(U16,39366),sM=B(8910),U=al(U16,K*18),cM=B(K*10),R=al(U16,K*18),L2M=al(U8,4),
eM=B(K*10),zM=A(240),T=al(U16,W*16),cC=B(K*16),eC=B(K*16),zC=A(384),tD=al(U8,W),
fR=al(I32,1013760).fill(-1),fT=al(I32,N1*18),fD=al(U8,N1),b4=al(I32,1<<10),b5=al(I32,1<<13),b6=al(I32,1<<16),b7=al(I32,1<<19),l8=al(I32,(N1*W+31)>>>5),l9=al(I32,(N1*W+31)>>>5),
pC=A(K*24),pE=A(K*24),pM=A(K),cR=al(I32,K).fill(-1),cGA=al(U8,CG*3),cG=[0,1,2].map(i=>cGA.subarray(i*CG,(i+1)*CG)),
c1=al(I32,N2*18),cs=al(U16,N2),tB0=al(U16,W),ng=al(U8,8),
VM=al(U8,126),VL=al(U8,7),Q=al(U8,18),VS=al(U8,2016),gK=new Float64Array(E),gV=A(E);
L2M.set([4,7,13,16]);ng.set([3,5,6,8,12,14,15,17]);
let uLB=L2M[0]*K;
for(let m=0;m<18;m++)Q[m]=(m/3)|0;
for(let l=0;l<7;l++){let n=0;for(let m=0;m<18;m++){let f=Q[m];if(l<6&&(f==l||f==l-3))continue;VM[l*18+n++]=m;}VL[l]=n;for(let s=0;s<16;s++)for(let i=0;i<n;i++)VS[(s*7+l)*18+i]=SV[s*18+VM[l*18+i]];}
function init(){
let c=mk(),d=A(),i,j,m,s,u,v,h,t,b,sC=B(7920),sx=B(7920),fP=B(32768);
for(i=0;i<495;i++){sS(c,i);for(j=0,b=0;j<12;j++)if(c[16+j]>7)b|=1<<j;mS[b]=i;for(m=0;m<18;m++)sM[i*18+m]=gS(P(c,M[m],d));for(s=0;s<16;s++){cS(s,c,d);sC[i*16+s]=gS(d);sx[i*16+s]=gX(d,28,11,2);}}
c=mk();for(i=0;i<2048;i++){sX(c,28,11,2,i);for(m=0;m<18;m++)fM[i*18+m]=gX(P(c,M[m],d),28,11,2);for(s=0;s<16;s++)fP[i*16+s]=gX(cS(s,c,d),28,11,2)^sx[s];}
c=mk();for(i=0;i<W;i++){sX(c,8,7,3,i);for(m=0;m<18;m++)tM[i*18+m]=gX(P(c,M[m],d),8,7,3)<<4;for(s=0;s<16;s++)T[(i<<4)|s]=gX(cS(s,c,d),8,7,3);}
const b1=(w,mv,n)=>{w.fill(255);w[0]=0;let q=B(n);for(h=0,t=1;h<t;){u=q[h++];let x=w[u]+1;b=u*18;for(m=0;m<18;m++){v=mv[b+m]>>4;if(w[v]>254){w[v]=x;q[t++]=v;}}}},
ob=(n,r,q,w,fn)=>{for(let k=0,i=0;i<n;i++){if(r[i]+1)continue;q[k]=i;let sf=0;for(s=0;s<16;s++){let z=fn(i,s);if(z==i)sf|=1<<s;if(r[z]<0)r[z]=(k<<4)|SI[s];}w[k++]=sf;}};
b1(tD,tM,W);
let f0=D(N1),fS=B(N1);
ob(1013760,fR,f0,fS,(i,s)=>(sC[(i>>11)*16+s]<<11)|(fP[(i&2047)*16+s]^sx[(i>>11)*16+s]));
for(i=0;i<N1;i++){let r=f0[i],a=r>>11,e=r&2047;b=i*18;for(m=0;m<18;m++)fT[b+m]=fR[(sM[a*18+m]<<11)|fM[e*18+m]];}
b1(fD,fT,N1);
const mP=(i,d)=>{l8[i>>>5]|=1<<i;if(d<8){let x=V(i,H),m=(1<<x)|(1<<(x>>>5))|(1<<(x>>>10));b7[x>>>13]|=m;if(d<7){b6[x>>>16]|=m;if(d<6){b5[x>>>19]|=m;if(d<5)b4[x>>>22]|=m;}}}},
nx=D(12e5),sb=(fr,mR,mv,st)=>{
for(let dp=0;dp<mR;dp++){
let nd=dp+1,s0=dp<mR-1,nl=0,ad=(a,e)=>{let ix=a*W+e;if(l8[ix>>>5]&(1<<ix))return 0;mP(ix,nd);if(s0)nx[nl++]=(a<<12)|e;return 1;};
for(let i=0;i<fr.length;i++){let q=fr[i],cb=(q>>>12)*18,o=(q&4095)*18;for(let m=0;m<18;m++){let f=mv[cb+m],a=f>>4,e=T[tM[o+m]|(f&15)];if(ad(a,e)){let sf=st[a];if(sf-1)for(let k=1;k<16;k++)if(sf&(1<<k))ad(a,T[(e<<4)|k]);}}}
if(s0)fr=nx.slice(0,nl);
}
};
mP(0,0);sb([0],8,fT,fS);
let p8=A(8),q8=A(8),r8=(a,b,o)=>{for(let k=0;k<8;k++)q8[k]=a[b[o+k]];return gP(q8,0,8);},qC=(a,b,o)=>{for(let k=0;k<8;k++)q8[k]=a[o+p8[b[o+k]]];return gP(q8,0,8);};
for(i=0;i<K;i++){
sP(p8,0,8,i);let a=i*18,b=i*10,e=i*16;
for(m=0;m<18;m++){let x=M[m];U[a+m]=r8(p8,x,0);R[m*K+i]=r8(x,p8,0);}
for(j=0;j<10;j++){let g=G1[j];cM[b+j]=U[a+g];eM[b+j]=r8(p8,M[g],16);}
for(s=0;s<16;s++){let a0=S[s],b0=S[SI[s]];cC[e+s]=qC(a0,b0,0);eC[e+s]=qC(a0,b0,16);}
}
c=mk();for(i=0;i<24;i++){sP(c,24,4,i,8);for(j=0;j<10;j++)zM[i*10+j]=gP(P(c,M[G1[j]],d),24,4);for(s=0;s<16;s++)zC[i*16+s]=gP(cS(s,c,d),24,4);}
const b2=(tb,mv)=>{tb.fill(255);tb[0]=0;let q=D(K*24);for(h=0,t=1;h<t;){let st=q[h++],p=st>>>5,o=st&31,x=tb[p*24+o]+1,pb=p*10,ob=o*10;for(j=0;j<10;j++){let a=mv[pb+j],e=zM[ob+j],y=a*24+e;if(tb[y]>254){tb[y]=x;q[t++]=(a<<5)|e;}}}};
b2(pC,cM);b2(pE,eM);
for(i=0;i<K;i++){for(j=0,m=255,b=i*24;j<24;j++)if(pC[b+j]<m)m=pC[b+j];pM[i]=m;}
let c0=B(N2),tG=new U8(MB,l9.byteOffset,N2*W);
ob(K,cR,c0,cs,(i,s)=>cC[i*16+s]);
for(i=0;i<N2;i++){let a=c0[i]*18,e=i*18;for(m=0;m<18;m++)c1[e+m]=cR[U[a+m]];}
for(i=0;i<K;i++)cR[i]=(((cR[i]>>4)*W)<<4)|(cR[i]&15);
for(let k=2;k<5;k++){
tG.fill(9);for(i=0;i<N2;i++)if(pM[c0[i]]<=k)tG[i*W]=0;
wCG(k<4?7:6);
let tb=cG[k-2];for(i=0;i<tb.length;i++)tb[i]=tG[i<<1]|(tG[(i<<1)|1]<<4);
}
l9.fill(0);wL9();
gh(gk(0,0,0)+1,0);
let fc=[0],fe=[0],nc=B(8192),ne=D(8192);
for(let d=0;d<7;d++){
let x=d+1,s0=d<6,nl=0;
for(i=0;i<fc.length;i++){let a=fc[i]*10,e0=fe[i],b=(e0>>5)*10,o=(e0&31)*10;for(j=0;j<10;j++){let cp=cM[a+j],ep=eM[b+j],sl=zM[o+j];if(gh(gk(cp,ep,sl)+1,x)&&s0){nc[nl]=cp;ne[nl++]=(ep<<5)|sl;}}}
if(s0){fc=nc.slice(0,nl);fe=ne.slice(0,nl);}
}
}
const gk=(c,e,s)=>{let a=c*16,b=e*16,d=s*16,r=1e15,m=K;for(let i=0;i<16;i++){let v=cC[a+i];if(v<=m){let k=(v*K+eC[b+i])*24+zC[d+i];if(v<m||k<r){m=v;r=k;}}}return r;},
gh=(k,d=-1)=>{let l=k>>>0,h=(V(l^((k/2**32)|0),H)^V(l>>>16,0x85ebca77))>>>0;h^=h>>>15;h=V(h,0x2c1b3c6d)>>>0;for(let i=(h^(h>>>12))&GM;;i=(i+1)&GM){let v=gK[i];if(v==k)return d<0?gV[i]:0;if(!v){if(d<0)return-1;gK[i]=k;gV[i]=d;return 1;}}},
gl=(c,e,s)=>gh(gk(c,e,s)+1),
gr=(c,e,s,d)=>{let r=[];for(;d;d--)for(let j=0;j<10;j++){let a=cM[c*10+j],b=eM[e*10+j],o=zM[s*10+j];if(gl(a,b,o)==d-1){r.push(G1[j]);c=a;e=b;s=o;break;}}return r;},
sp=a=>{let s=[];for(let u of a){while(s.length){let p=s.at(-1),x=Q[p],y=Q[u];if(x==y){let q=(p%3+u%3+2)&3;s.pop();if(!q){u=-1;break;}u=x*3+q-1;}else if(s.length>1&&x%3==y%3&&Q[s.at(-2)]==y){let d=s.pop(),v=s.pop(),q=(v%3+u%3+2)&3;if(q)s.push(y*3+q-1);u=d;}else break;}if(u>=0)s.push(u);}return s;},
pp=A(24);let pn=0;
function p2(c,e,s,r,l,d,n){
if(r<8){let v=gl(c,e,s);return v>=0&&v<=r?[...pp.subarray(0,d),...gr(c,e,s,v)]:0;}
if(++pn>n||pC[c*24+s]>r||pE[e*24+s]>r)return 0;
let a=c*10,b=e*10,o=s*10;
for(let j=0;j<10;j++){let m=G1[j],f=Q[m];if(f==l||(l>=0&&f==l-3))continue;pp[d]=m;let x=p2(cM[a+j],eM[b+j],zM[o+j],r-1,f,d+1,n);if(x||pn>n)return x;}
return 0;
}
const s2=(c,e,s,m,l,n)=>{
if(m<0)return 0;let a=pC[c*24+s],b=pE[e*24+s];if(a>m||b>m)return 0;
let d=gl(c,e,s);if(d>=0)return d<=m?gr(c,e,s,d):0;if(m<8)return 0;
pn=0;for(let k=Math.max(8,a,b);k<=m;k++){let x=p2(c,e,s,k,l,0,n);if(x||pn>n)return x;}return 0;
},
um=(p,n,q,b,k,w)=>{let o=(w%3?3-w%3:0)*18,r=[...p.subarray(0,n),...q,...[...b.subarray(0,k)].reverse()].map(x=>AV[o+x]);return sp(w>2?r.reverse().map(x=>x-x%3+2-x%3):r);};
let Z,cW=0,cF=-1,X=0;
const ce=()=>{H32[2]=H32[0]+E;if(nw()-T0>=55000){X=1;H32[1]=0;return 1;}return 0;},
tA=A(),tB=A(),pP=al(U8,16),bR=al(U8,8),J=al(U8,320),bV=[0,1,2,3,4,5,6,7].map(i=>J.subarray(i*40,i*40+40));
function ch(n,p,l,m){
let b=H32[4],t=b+n,a=cF>=0?cF:t<9?3:t<11?11-t:0,k=mn(Z.l-1-t,7+a);if(k<0)return;
let u=(m&1)&&pM[p]<=k,q=(m&2)?R[H32[7]+p]:0,v=(m&2)&&pM[q]<=k;if(!u&&!v)return;
let eS=bV[b],eD=tA,z=a?a<2?12:a<3?120:600:0;
for(let j=0;j<n;j++){let x=M[pP[j]];for(let i=16;i<28;i++)eD[i]=eS[16+x[i]];eS=eD;eD=eS==tA?tB:tA;}
const tr=(c,es,w)=>{let s=gP(es,24,4);if(pC[c*24+s]>k)return;let e=gP(es,16,8);if(pE[e*24+s]>k)return;let o=s2(c,e,s,k,n?l:-1,z);if(o){if(w>=0)bR[b-1]=w+2;let r=um(pP,n,o,bR,b,cW);if(r.length<Z.l){Z.b=r;Z.l=r.length;H32[3]=Z.l-1-b;}if(w>=0)bR[b-1]=w;k=mn(Z.l-1-t,7+a);}};
if(u)tr(p,eS,-1);
if(v&&k>=0){let w=bR[b-1],y=M[w+1];for(let i=16;i<28;i++)eD[i]=y[16+eS[i]];tr(q,eD,w);}
}
const NW=al(U8,4),eP=al(U8,12),cP=al(U8,8),FB=al(U16,12),TD=al(I16,48);
NW.set([3,6,12,15]);
for(let i=0;i<11;i++)FB[i]=1024>>i;
for(let s=0,p=729;s<7;s++,p/=3)for(let d=1;d<3;d++)for(let o=0;o<3;o++)TD[(d-1)*24+s*3+o]=((o+d)%3-o)*p;
const bW=()=>{
let oCG=cGA.byteOffset,oL8=l8.byteOffset,oL9=l9.byteOffset,oB4=b4.byteOffset,oB5=b5.byteOffset,oB6=b6.byteOffset,oB7=b7.byteOffset,
oCR=cR.byteOffset,oSR=SR.byteOffset,oT=T.byteOffset,oR=R.byteOffset,oU=U.byteOffset,oTM=tM.byteOffset,
oFT=fT.byteOffset,oFR=fR.byteOffset,oTD0=tD.byteOffset,oFD=fD.byteOffset,oSM=SM.byteOffset,oVM=VM.byteOffset,
oVL=VL.byteOffset,oQ=Q.byteOffset,oVS=VS.byteOffset,oPP=pP.byteOffset,oBR=bR.byteOffset,oJ=J.byteOffset,
oEP=eP.byteOffset,oCP=cP.byteOffset,oMF=MF.byteOffset,oFC=FCF.byteOffset,oFE=FEF.byteOffset,oNW=NW.byteOffset,
oL2=L2M.byteOffset,oMS=mS.byteOffset,oFB=FB.byteOffset,oTD=TD.byteOffset,
oC1=c1.byteOffset,oCS=cs.byteOffset,oTB0=tB0.byteOffset,oNG=ng.byteOffset,
uv=n=>{let r=[];do{let b=n&127;n>>>=7;r.push(n?b|128:b);}while(n);return r;},
sv=n=>{n|=0;let r=[];for(;;){let b=n&127;n>>=7;if((!n&&!(b&64))||(n==-1&&(b&64))){r.push(b);return r;}r.push(b|128);}},
vc=a=>[...uv(a.length),...a.flat()],sc=(i,b)=>[i,...uv(b.length),...b],
st=s=>[s.length,...[...s].map(c=>c.charCodeAt(0))],
ft=(p,r)=>[0x60,...uv(p.length),...p,...uv(r.length),...r],I=0x7f,
lg=i=>[0x20,i],ls=i=>[0x21,i],lt=i=>[0x22,i],ic=n=>[0x41,...sv(n)],
l32=(o=0)=>[0x28,2,...uv(o)],l8b=(o=0)=>[0x2d,0,...uv(o)],l16s=(o=0)=>[0x2e,1,...uv(o)],l16=(o=0)=>[0x2f,1,...uv(o)],
s32=(o=0)=>[0x36,2,...uv(o)],s8=(o=0)=>[0x3a,0,...uv(o)],s16=(o=0)=>[0x3b,1,...uv(o)],
BL=[0x02,0x40],LP=[0x03,0x40],IF=[0x04,0x40],EL=[0x05],EN=[0x0b],BR=d=>[0x0c,d],BI=d=>[0x0d,d],RT=[0x0f],CL=f=>[0x10,f],SL=[0x1b],
EZ=0x45,EQ=0x46,NE=0x47,LT=0x48,GT=0x4a,LE=0x4c,GE=0x4e,AD=0x6a,SB=0x6b,ML=0x6c,RU=0x70,AN=0x71,OR=0x72,XR=0x73,SHL=0x74,SRS=0x75,SRU=0x76,
rH=i=>[ic(0),l32(i*4)],wH=(i,v)=>[ic(0),v,s32(i*4)],
fn=(nl,...ops)=>{let b=[...(nl?[1,...uv(nl),I]:[0]),...ops.flat(9),0x0b];return[...uv(b.length),...b];},
bm=lh=>[ic(1),lg(lh),SHL,ic(1),lg(lh),ic(5),SRU,SHL,OR,ic(1),lg(lh),ic(10),SRU,SHL,OR],
ggW=(la,lmx)=>[ic(0),lg(la),ic(2),SB,ic(CG),ML,lg(la),ic(2),LT,SL,ic(oCG),AD,ic(0),lg(la),lmx,LT,SL];
const fG1=fn(2,
  lg(0),EZ,IF,ic(0),RT,EN,
  lg(0),ic(5),SRU,ic(2),SHL,l32(oL9),ic(1),lg(0),SHL,AN,EZ,IF,ic(10),RT,EN,
  lg(0),ic(5),SRU,ic(2),SHL,l32(oL8),ic(1),lg(0),SHL,AN,EZ,IF,ic(9),RT,EN,
  lg(0),ic(H),ML,ls(1),bm(1),ls(2),
  lg(1),ic(13),SRU,ic(2),SHL,l32(oB7),lg(2),AN,lg(2),NE,IF,ic(8),RT,EN,
  lg(1),ic(16),SRU,ic(2),SHL,l32(oB6),lg(2),AN,lg(2),NE,IF,ic(7),RT,EN,
  lg(1),ic(19),SRU,ic(2),SHL,l32(oB5),lg(2),AN,lg(2),NE,IF,ic(6),RT,EN,
  lg(1),ic(22),SRU,ic(2),SHL,l32(oB4),lg(2),AN,lg(2),NE,IF,ic(5),RT,EN,
  ic(1)
);
const cgChk=(pExpr,isM2)=>[
  pExpr,ic(2),SHL,l32(oCR),lt(6),ic(4),SRS,
  lg(2),lg(3),lg(6),ic(15),AN,OR,l8b(oSR),OR,ic(1),SHL,l16(oT),AD,lt(7),
  ic(1),SRU,lg(0),AD,l8b(0),lg(7),ic(1),AN,ic(2),SHL,SRU,ic(15),AN,lg(5),GT,IF,
  ...(isM2?[ic(0),RT]:[lg(4),ic(2),AN,lt(4),EZ,IF,ic(0),RT,EN]),EN
];
const fCG=fn(2,
  lg(4),ic(1),AN,IF,cgChk(lg(1),0),EN,
  lg(4),ic(2),EQ,IF,cgChk([rH(7),lg(1),AD,ic(1),SHL,l16(oR)],1),EN,
  lg(4)
);
const p1L=(md)=>[
  ic(0),ls(16),BL,LP,lg(16),lg(15),GE,BI(1),BL,
    lg(14),lg(16),AD,l8b(oVS),ls(18),
    ...(md<2?[
      lg(10),lg(18),AD,ic(1),SHL,l16(oTM),ls(23),
      lg(23),ic(4),SRU,l8b(oTD0),lg(11),GT,BI(0),
      lg(9),lg(18),AD,ic(2),SHL,l32(oFT),lt(24),ic(4),SRS,ls(25),
      lg(25),l8b(oFD),lg(11),GT,BI(0),
      lg(24),ic(15),AN,ls(26),
      lg(23),lg(26),OR,ic(1),SHL,l16(oT),ls(17),
      ...(md==1?[
        lg(25),ic(W),ML,lg(17),AD,ic(H),ML,ls(24),bm(24),ls(29),
        lg(24),lg(28),SRU,ic(2),SHL,lg(27),AD,l32(0),lg(29),AN,lg(29),NE,BI(0),
      ]:[]),
    ]:md<4?[
      lg(9),lg(18),AD,ic(2),SHL,l32(oFT),lt(24),ic(4),SRS,ls(25),
      ...(md==2?[lg(25),l8b(oFD),ic(6),GT,BI(0)]:[]),
      lg(24),ic(15),AN,ls(26),
      lg(10),lg(18),AD,ic(1),SHL,l16(oTM),lt(23),lg(26),OR,ic(1),SHL,l16(oT),ls(17),
      lg(25),ic(W),ML,lg(17),AD,ic(H),ML,ls(24),bm(24),ls(29),
      lg(24),ic(md==2?16:13),SRU,ic(2),SHL,l32(md==2?oB6:oB7),lg(29),AN,lg(29),NE,BI(0),
    ]:[
      lg(9),lg(18),AD,ic(2),SHL,l32(oFT),lt(24),ic(4),SRS,ls(25),
      lg(24),ic(15),AN,ls(26),
      lg(10),lg(18),AD,ic(1),SHL,l16(oTM),lg(26),OR,ic(1),SHL,l16(oT),ls(17),
      ...(md<6?[
        lg(25),ic(W),ML,lg(17),AD,lt(29),ic(5),SRU,ic(2),SHL,l32(md==4?oL8:oL9),ic(1),lg(29),SHL,AN,EZ,BI(0),
      ]:[]),
    ]),
    lg(25),lg(17),OR,EZ,BI(0),
    lg(13),lg(16),AD,l8b(oVM),ls(24),
    lg(12),lg(24),AD,ic(1),SHL,l16(oU),ls(30),
    ...(md<4?[
      lg(21),IF,lg(21),lg(30),lg(23),lg(20),lg(7),lg(11),CL(3),lt(29),EZ,BI(1),EL,lg(7),ls(29),EN,
    ]:[lg(7),ls(29)]),
    lg(6),lg(24),s8(oPP),
    lg(25),lg(26),ic(4),SHL,lg(1),OR,l8b(oSM),lg(17),lg(30),lg(11),lg(24),l8b(oQ),lg(6),ic(1),AD,lg(29),CL(4),
    rH(0),rH(1),GT,lg(6),lg(4),AD,rH(3),GT,OR,IF,RT,EN,
    ...(md<4?[rH(3),lg(19),NE,IF,rH(3),lt(19),lg(6),SB,lg(4),SB,ls(8),ggW(8,lg(22)),ls(21),EN]:[]),
  EN,lg(16),ic(1),AD,ls(16),BR(0),EN,EN,RT
];
const fP1=fn(23,
  lg(4),EZ,IF,lg(0),lg(2),OR,EZ,IF,lg(6),lg(3),lg(5),ic(-1),lg(5),ic(6),LT,SL,lg(7),CL(0),EN,RT,EN,
  rH(3),lg(6),SB,lg(4),SB,lt(8),ic(0),LT,IF,RT,EN,
  lg(4),ic(1),SB,lt(11),EZ,IF,
    wH(0,[rH(0),ic(1),AD]),
    lg(0),ic(18),ML,ls(9),lg(2),ic(18),ML,ls(10),lg(3),ic(18),ML,ls(12),lg(5),ic(18),ML,ls(13),
    lg(1),ic(7),ML,lg(5),AD,ic(18),ML,ls(14),lg(5),l8b(oVL),ls(15),ic(0),ls(16),
    BL,LP,lg(16),lg(15),GE,BI(1),BL,
      lg(13),lg(16),AD,l8b(oVM),lt(17),ic(3),RU,ic(1),EQ,BI(0),
      lg(17),l8b(oQ),ic(3),RU,EZ,BI(0),
      lg(14),lg(16),AD,l8b(oVS),ls(18),
      lg(10),lg(18),AD,ic(1),SHL,l16(oTM),BI(0),
      lg(9),lg(18),AD,ic(2),SHL,l32(oFT),ic(4),SRS,BI(0),
      lg(6),lg(17),s8(oPP),
      lg(6),ic(1),AD,lg(12),lg(17),AD,ic(1),SHL,l16(oU),lg(17),l8b(oQ),lg(7),CL(0),
      lg(6),ic(1),AD,rH(3),GT,IF,RT,EN,
    EN,lg(16),ic(1),AD,ls(16),BR(0),EN,EN,RT,EN,
  wH(0,[rH(0),ic(2),AD,lt(24)]),
  lg(24),rH(1),GT,IF,RT,EN,
  lg(24),rH(2),GE,IF,CL(1),IF,RT,EN,EN,
  lg(0),ic(18),ML,ls(9),lg(2),ic(18),ML,ls(10),lg(3),ic(18),ML,ls(12),lg(5),ic(18),ML,ls(13),
  lg(1),ic(7),ML,lg(5),AD,ic(18),ML,ls(14),lg(5),l8b(oVL),ls(15),
  lg(11),ic(8),LT,IF,
    rH(3),ls(19),lg(1),ic(4),SHL,ls(20),
    ic(5),ic(4),lg(11),ic(7),LT,SL,ls(22),ggW(8,lg(22)),ls(21),
    lg(11),ic(4),LT,IF,p1L(0),EN,
    lg(11),ic(6),LT,IF,ic(22),ic(19),lg(11),ic(4),EQ,SL,ls(28),ic(oB4),ic(oB5),lg(11),ic(4),EQ,SL,ls(27),p1L(1),EN,
    lg(11),ic(6),EQ,IF,p1L(2),EN,
    p1L(3),
  EN,
  lg(11),ic(8),EQ,IF,p1L(4),EN,
  lg(11),ic(9),EQ,IF,p1L(5),EN,
  p1L(6)
);
const fP0=fn(1,
  rH(3),lg(4),SB,lt(6),ic(0),LT,IF,RT,EN,
  lg(6),ic(5),LT,IF,lg(4),ic(0),GT,IF,lg(4),ic(7),ic(6),lg(6),ic(4),LT,SL,LE,IF,
    ic(0),lg(6),ic(2),SB,ic(CG),ML,lg(6),ic(2),LT,SL,ic(oCG),AD,
    lg(3),lg(2),ic(4),SHL,lg(1),ic(4),SHL,lg(5),lg(4),CL(3),lt(5),EZ,IF,RT,EN,
  EN,EN,EN,
  lg(0),lg(1),lg(2),lg(3),lg(4),ic(6),ic(0),lg(5),CL(4)
);
const fDF=fn(20,
  rH(0),rH(1),GT,rH(5),rH(3),GT,OR,IF,RT,EN,
  lg(0),ic(40),ML,lt(3),ic(40),AD,ls(4),
  lg(0),ic(1),AD,rH(4),EQ,IF,
    ic(0),ls(5),ic(0),ls(6),ic(0),ls(7),lg(3),ic(8),AD,ls(8),
    ic(0),ls(9),BL,LP,lg(9),ic(12),GE,BI(1),
      lg(3),lg(9),AD,l8b(oJ+16),ls(10),
      lg(10),lg(9),s8(oEP),
      lg(10),ic(7),GT,IF,lg(5),ic(1),lg(9),SHL,OR,ls(5),EN,
      lg(9),ic(11),LT,IF,lg(6),ic(1),SHL,lg(3),lg(9),AD,l8b(oJ+28),OR,ls(6),EN,
      lg(9),ic(1),AD,ls(9),BR(0),
    EN,EN,
    ic(0),ls(9),BL,LP,lg(9),ic(8),GE,BI(1),
      lg(3),lg(9),AD,l8b(oJ),lg(9),s8(oCP),
      lg(9),ic(7),LT,IF,lg(7),ic(3),ML,lg(8),lg(9),AD,l8b(oJ),AD,ls(7),EN,
      lg(9),ic(1),AD,ls(9),BR(0),
    EN,EN,
    ic(0),ls(11),BL,LP,lg(11),ic(4),GE,BI(1),BL,
      lg(11),l8b(oNW),lt(12),l8b(oQ),ls(13),
      lg(1),ic(6),LT,IF,lg(13),lg(1),EQ,lg(13),lg(1),ic(3),SB,EQ,OR,BI(1),EN,
      wH(0,[rH(0),ic(1),ic(2),rH(6),ic(7),EQ,SL,AD]),
      rH(0),rH(2),GE,IF,CL(1),IF,RT,EN,EN,
      lg(5),ls(14),lg(6),ls(15),
      [0,1,2,3].map(i=>[
        lg(13),ic(2),SHL,l8b(oFE+i),l8b(oEP),ls(10),
        lg(14),ic(1),lg(10),SHL,XR,ls(14),
        lg(11),ic(1),AN,IF,lg(15),lg(10),ic(1),SHL,l16(oFB),XR,ls(15),EN,
      ]),
      lg(14),ic(1),SHL,l16s(oMS),ic(11),SHL,lg(15),OR,ic(2),SHL,l32(oFR),lt(16),ic(4),SRS,ls(17),
      lg(16),ic(15),AN,ls(18),
      lg(7),
      [0,1,2,3].map(i=>[
        lg(13),ic(2),SHL,l8b(oFC+i),l8b(oCP),lt(10),ic(3),ML,lg(8),lg(10),AD,l8b(oJ),AD,ic(1),SHL,l16s(oTD+(i&1)*48),AD
      ]),
      ls(19),
      lg(19),ic(4),SHL,lg(18),OR,ic(1),SHL,l16(oT),ls(20),
      rH(5),ls(21),
      rH(6),ic(7),EQ,IF,
        lg(17),ic(W),ML,lg(20),AD,ic(H),ML,ls(16),bm(16),ls(14),
        lg(16),ic(13),SRU,ic(2),SHL,l32(oB7),lg(14),AN,lg(14),NE,BI(1),
        lg(16),ic(16),SRU,ic(2),SHL,l32(oB6),lg(14),AN,lg(14),NE,IF,
          ic(7),lg(21),lg(21),ic(7),LT,SL,ls(21),
        EN,
      EL,
        rH(5),ic(9),LT,IF,
          lg(17),ic(W),ML,lg(20),AD,CL(2),lt(16),rH(6),GT,BI(2),
          lg(16),lg(21),lg(16),lg(21),GT,SL,ls(21),
        EL,
          rH(5),ic(9),EQ,IF,
            lg(17),ic(W),ML,lg(20),AD,lt(16),ic(5),SRU,ic(2),SHL,l32(oL9),ic(1),lg(16),SHL,AN,EZ,IF,
              rH(6),ic(9),EQ,BI(4),
              ic(10),ls(21),
            EN,
          EN,
        EN,
      EN,
      rH(6),rH(3),rH(6),rH(3),LT,SL,ls(22),
      lg(21),lg(22),GT,BI(0),
      lg(12),ic(40),ML,ls(14),ic(0),ls(9),
      BL,LP,lg(9),ic(12),GE,BI(1),
        lg(4),lg(9),AD,lg(14),lg(3),lg(9),AD,l8b(oJ+16),AD,l8b(oMF+16),s8(oJ+16),
        lg(9),ic(1),AD,ls(9),BR(0),
      EN,EN,
      lg(0),lg(12),s8(oBR),
      wH(7,[lg(11),l8b(oL2),ic(K),ML]),
      lg(12),ic(K),ML,lg(2),AD,ic(1),SHL,l16(oR),ls(10),
      lg(21),ls(9),
      BL,LP,lg(9),lg(22),GT,BI(1),lg(9),rH(3),GT,BI(1),
        lg(17),lg(18),lg(20),lg(10),lg(9),ic(3),CL(5),
        rH(0),rH(1),GT,IF,RT,EN,
        lg(9),ic(1),AD,ls(9),BR(0),
      EN,EN,
    EN,lg(11),ic(1),AD,ls(11),BR(0),EN,EN,RT,EN,
  lg(1),ic(18),ML,ls(5),lg(1),l8b(oVL),ls(6),ic(0),ls(11),
  BL,LP,lg(11),lg(6),GE,BI(1),
    lg(5),lg(11),AD,l8b(oVM),lt(12),ic(40),ML,ls(14),
    ic(0),ls(9),BL,LP,lg(9),ic(12),GE,BI(1),
      lg(9),ic(8),LT,IF,
        lg(3),lg(9),AD,l8b(oJ),ls(13),
        lg(4),lg(9),AD,lg(14),lg(13),AD,l8b(oMF),s8(oJ),
        lg(14),lg(13),AD,l8b(oMF+8),lg(3),lg(9),AD,l8b(oJ+8),AD,ls(10),
        lg(4),lg(9),AD,lg(10),ic(3),SB,lg(10),lg(10),ic(2),GT,SL,s8(oJ+8),
      EN,
      lg(3),lg(9),AD,l8b(oJ+16),ls(13),
      lg(4),lg(9),AD,lg(14),lg(13),AD,l8b(oMF+16),s8(oJ+16),
      lg(4),lg(9),AD,lg(14),lg(13),AD,l8b(oMF+28),lg(3),lg(9),AD,l8b(oJ+28),XR,s8(oJ+28),
      lg(9),ic(1),AD,ls(9),BR(0),
    EN,EN,
    lg(0),lg(12),s8(oBR),
    lg(0),ic(1),AD,lg(12),l8b(oQ),lg(12),ic(K),ML,lg(2),AD,ic(1),SHL,l16(oR),CL(6),
    rH(0),rH(1),GT,IF,RT,EN,
    lg(11),ic(1),AD,ls(11),BR(0),
  EN,EN
);
const fCGW=fn(15,
  ic(0),ls(1),BL,LP,lg(1),lg(0),GE,BI(1),
    lg(1),ic(1),AD,ls(2),
    ic(18),ic(8),lg(1),SL,ls(3),
    ic(0),ls(4),BL,LP,lg(4),ic(N2),GE,BI(1),BL,
      lg(4),ic(W),ML,ls(5),ic(0),ls(6),ic(0),ls(7),
      BL,LP,lg(7),ic(W),GE,BI(1),
        lg(5),lg(7),AD,l8b(oL9),lg(1),EQ,IF,lg(6),ic(1),SHL,lg(7),ic(18),ML,s16(oTB0),lg(6),ic(1),AD,ls(6),EN,
        lg(7),ic(1),AD,ls(7),BR(0),
      EN,EN,
      lg(6),EZ,BI(0),
      ic(0),ls(8),BL,LP,lg(8),lg(3),GE,BI(1),
        lg(8),lg(8),l8b(oNG),lg(1),SL,ls(9),
        lg(4),ic(18),ML,lg(9),AD,ic(2),SHL,l32(oC1),lt(10),ic(4),SRS,lt(11),ic(1),SHL,l16(oCS),ls(13),
        lg(11),ic(W),ML,ls(11),lg(10),ic(15),AN,ls(12),
        ic(0),ls(7),BL,LP,lg(7),lg(6),GE,BI(1),
          lg(7),ic(1),SHL,l16(oTB0),lg(9),AD,ic(1),SHL,l16(oTM),lg(12),OR,ic(1),SHL,l16(oT),ls(14),
          lg(11),lg(14),AD,l8b(oL9),ic(8),GT,IF,
            lg(11),lg(14),AD,lg(2),s8(oL9),
            lg(13),ic(1),GT,IF,
              ic(1),ls(15),BL,LP,lg(15),ic(16),GE,BI(1),
                lg(13),ic(1),lg(15),SHL,AN,IF,
                  lg(14),ic(4),SHL,lg(15),OR,ic(1),SHL,l16(oT),ls(10),
                  lg(11),lg(10),AD,l8b(oL9),ic(8),GT,IF,lg(11),lg(10),AD,lg(2),s8(oL9),EN,
                EN,
                lg(15),ic(1),AD,ls(15),BR(0),
              EN,EN,
            EN,
          EN,
          lg(7),ic(1),AD,ls(7),BR(0),
        EN,EN,
        lg(8),ic(1),AD,ls(8),BR(0),
      EN,EN,
    EN,lg(4),ic(1),AD,ls(4),BR(0),EN,EN,
    lg(1),ic(1),AD,ls(1),BR(0),
  EN,EN
);
const fL9=fn(10,
  ic(0),ls(0),BL,LP,lg(0),ic(N1),GE,BI(1),BL,
    lg(0),ic(W),ML,ls(1),ic(0),ls(2),ic(0),ls(3),
    BL,LP,lg(3),ic(W),GE,BI(1),
      lg(1),lg(3),AD,lt(9),ic(5),SRU,ic(2),SHL,l32(oL8),lt(5),EZ,IF,
        lg(3),ic(32),lg(9),ic(31),AN,SB,AD,ls(3),BR(1),
      EN,
      lg(5),ic(1),lg(9),SHL,AN,IF,
        lg(2),ic(1),SHL,lg(3),ic(18),ML,s16(oTB0),lg(2),ic(1),AD,ls(2),
      EN,
      lg(3),ic(1),AD,ls(3),BR(0),
    EN,EN,
    lg(2),EZ,BI(0),
    ic(0),ls(4),BL,LP,lg(4),ic(18),GE,BI(1),
      lg(0),ic(18),ML,lg(4),AD,ic(2),SHL,l32(oFT),lt(5),ic(4),SRS,ic(W),ML,ls(6),
      lg(5),ic(15),AN,ls(7),
      ic(0),ls(8),BL,LP,lg(8),lg(2),GE,BI(1),
        lg(6),lg(8),ic(1),SHL,l16(oTB0),lg(4),AD,ic(1),SHL,l16(oTM),lg(7),OR,ic(1),SHL,l16(oT),AD,lt(9),
        ic(5),SRU,ic(2),SHL,lt(5),lg(5),l32(oL9),ic(1),lg(9),SHL,OR,s32(oL9),
        lg(8),ic(1),AD,ls(8),BR(0),
      EN,EN,
      lg(4),ic(1),AD,ls(4),BR(0),
    EN,EN,
  EN,lg(0),ic(1),AD,ls(0),BR(0),EN,EN
);
const types=[ft([I,I,I,I],[]),ft([],[I]),ft([I],[I]),ft([I,I,I,I,I,I],[I]),ft([I,I,I,I,I,I,I,I],[]),ft([I,I,I,I,I,I],[]),ft([I,I,I],[]),ft([I],[]),ft([],[])],
imps=[[...st('e'),...st('m'),2,0,...uv(928)],[...st('e'),...st('c'),0,0],[...st('e'),...st('t'),0,1]],
exps=[[...st('g'),0,2],[...st('p'),0,5],[...st('d'),0,6],[...st('c'),0,7],[...st('l'),0,8]],
bin=new U8([0,97,115,109,1,0,0,0,...sc(1,vc(types)),...sc(2,vc(imps)),...sc(3,vc([[2],[3],[4],[5],[6],[7],[8]])),...sc(7,vc(exps)),...sc(10,vc([fG1,fCG,fP1,fP0,fDF,fCGW,fL9]))]);
return new WebAssembly.Instance(new WebAssembly.Module(bin),{e:{m:WM,c:ch,t:ce}}).exports;
};
let wg1,wp0,wdf,wCG,wL9;
const rs=(z,v,b,a,e,f=-1)=>{
Z=z;cW=v;H32[4]=b;H32[5]=a;H32[6]=e;cF=f;H32[3]=z.l-1-b;if(a>H32[3])return;
if(!b){let o=z.v[v];J.set(o);let q=fR[(gS(o)<<11)|gX(o,28,11,2)],c=q>>4,s=q&15,t=T[(gX(o,8,7,3)<<4)|s],h=wg1(c*W+t);if(h>e)return;let p=gP(o,0,8),x=h>a?h:a,y=mn(e,H32[3]);for(let d=x;d<=y;d++){if(d>H32[3])break;wp0(c,s,t,p,d,1);if(H32[0]>H32[1])return;}return;}
J.set(z.v[v]);wdf(0,6,gP(z.v[v],0,8));
},
CP=[2e6,4e6,2e7,6e7,24e6],SH='00800990118022800aa0199033800bb11aa129911bb12aa1399144810cc11cc249923aa22bb255820dd259934aa31dd32cc33bb366740ee368831ee32dd33cc34bb35aa3',
TI=[60,90,110,120,35,60,95,105,25,52,85,95,20,45,78,92,0,0,35,65],
ev=(z,i,v,g)=>{let s=parseInt(SH.slice(i*4,i*4+4),16);H32[1]=mn(g,H32[0]+CP[s&15]);rs(z,v,s>>12,(s>>8)&15,(s>>4)&15);};
function sv(cs){
let a=cs.map(o=>{let v=iv(o);return{o,v:[o,cA(1,o),cA(2,o),v,cA(1,v),cA(2,v)],b:0,l:25};});
H32[2]=1e9;for(let z of a){if(iS(z.o)){z.b=[];z.l=0;continue;}H32[1]=H32[0]+3e5;for(let d=0;d<13&&!z.b;d++)for(let v=0;v<6&&!z.b;v++)rs(z,v,0,d,d,12);}
H32[2]=E;
for(let i=0;i<15&&!X;i++){if(i==10&&nw()-T0>=44000){X=1;break;}for(let z of a){if(X||z.l<=(i<10?14:15))continue;for(let v=0;v<6&&!X;v++)ev(z,i,v,1e9);}}
let B0=180e6,C0=15e6,ns=D(a.length).fill(90),nc=C0;H32[0]=0;H32[2]=E;
while(H32[0]<B0&&!X){
if(H32[0]>=nc){while(H32[0]>=nc)nc+=C0;if(nw()-T0>=44000)break;}
let pk=-1,bp=-1e9;
for(let i=0;i<a.length;i++){let u=ns[i],l=a[i].l;if(u>=204||l<16)continue;let j=(u/6)|0;if(j>28&&l<18)continue;let p=TI[(j<21?0:j<24?4:j<27?8:j<29?12:16)+(l>18?3:l-16)]*100-u;if(p>bp){bp=p;pk=i;}}
if(pk<0)break;
let u=ns[pk]++;ev(a[pk],(u/6)|0,u%6,B0);
}
return a.map(s=>s.b||[]);
}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
{let w=bW();wg1=w.g;wp0=w.p;wdf=w.d;wCG=w.c;wL9=w.l;}
init();
const d0=fs.readdirSync(I).sort(),r0=sv(d0.map(d=>pr(fs.readFileSync(`${I}/${d}/cube.txt`,'utf8').trim())));
d0.map((d,i)=>{fs.mkdirSync(`${O}/${d}`,{recursive:true});fs.writeFileSync(`${O}/${d}/solution.txt`,r0[i].map(m=>F[Q[m]]+['','2',"'"][m%3]).join(' ')+'\n');});
