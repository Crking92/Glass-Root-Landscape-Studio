const K="barberry";
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const spice=K==='spice',bar=K==='barberry',mim=K==='mimosa',wood=spice?[.43,.36,.25]:bar?[.44,.38,.25]:[.40,.33,.25],green=spice?(fall?[.83,.67,.14]:[.30,.49,.19]):bar?(dry?[.24,.36,.20]:[.22,.43,.24]):fall?[.45,.44,.19]:[.29,.49,.23];
function serrated(p,a,len){let old=p,ol=p,orr=p;for(let j=1;j<=6;j++){let t=j/6,mid=A(p,R(a,len*t,.012*t+.007*Math.sin(Math.PI*t))),w=len*.27*Math.sin(Math.PI*t)*(j%2?.9:1.35),s=R(a+1.5708,w),l=A(mid,s),r=S(mid,s);tri(ol,l,mid,green);tri(ol,mid,old,green);tri(orr,old,mid,M(green,.78));tri(orr,mid,r,M(green,.78));ol=l;orr=r;old=mid;}}
function leaf(p,a,len){if(spice){let q=A(p,R(a,.013,.005));tube(p,q,.0013,.0007,wood,3);blade(q,a,len,len*.31,.025,green);return}let e=A(p,R(a,len,.027));tube(p,e,.0015,.0007,[.32,.42,.19],3);if(bar){let pairs=[3,3,2][L];for(let j=1;j<=pairs;j++){let z=A(p,R(a,len*j/(pairs+1),.027*j/(pairs+1)));for(let side of [-1,1])serrated(z,a+side*.93,len*.44*(1-.15*j/pairs));}serrated(e,a,len*.44);return}let pairs=[3,2,2][L];for(let j=1;j<=pairs;j++){let z=A(p,R(a,len*j/(pairs+1)));for(let side of [-1,1]){let az=a+side*1.05,sz=len*.42;tube(z,A(z,R(az,sz)),.0008,.00035,green,3);for(let k=1;k<=[5,4,2][L];k++){let q=A(z,R(az,sz*k/6));for(let side2 of [-1,1])blade(q,az+side2*1.22,sz*.23,sz*.065,-.002,green)}}}}
function bloomHead(p,a){if(spice){if(fall){if((seed%2)===0){for(let k=0;k<2;k++){let q=A(p,R(a+k*1.8,.012,-.009));tube(p,q,.0008,.0005,wood,3);berry(q,.006,[.80,.08,.035]);}}}else if(stage==='young'){for(let k=0;k<[6,4,3][L];k++){let az=k*2.399,q=A(p,R(az,.008,.007));tube(p,q,.00065,.0004,wood,3);for(let j=0;j<5;j++)blade(q,az+j*1.256,.004,.0015,.002,[.91,.75,.16]);}}return}if(bar){let n=[6,4,3][L],prev=p;for(let j=1;j<=n;j++){let q=A(p,R(a,.008*j,.013*j));tube(prev,q,.0014,.0007,green,3);let z=A(q,R(a+j*2.399,.012,.006));tube(q,z,.0008,.0004,green,3);if(fall)berry(z,.005,[.66,.11,.08]);else for(let k=0;k<6;k++)blade(z,k*1.047,.005,.002,.003,[.96,.78,.12]);prev=q}return}
if(fall){blade(p,a,.05,.006,-.018,[.49,.34,.18]);return}let q=A(p,R(a,.013,.023));tube(p,q,.0009,.00055,wood,3);berry(q,.0035,[.74,.34,.52]);for(let j=0;j<[19,13,9][L];j++){let az=j*2.399,y=1-2*(j+.5)/[19,13,9][L],r=Math.sqrt(1-y*y),v=[Math.cos(az)*r,y,Math.sin(az)*r],b=A(q,M(v,.003)),tip=A(q,M(v,.008));tube(b,tip,.00036,.00023,[.87,.44,.65],3);}}
const H=spice?2.8:bar?1.28:1.18,W=spice?1.4:bar?.65:.98,nt=dc((spice?[10,7,5]:bar?[10,7,5]:[8,6,4])[L],2);
for(let i=0;i<nt;i++){let a=i*2.399+rand()*.6,h=H*(.6+.4*rand())*(.64+.36*age),lean=W*(.37+.55*rand()),base=R(a,.04+.05*rand()),ns=dc([9,7,5][L],3),prev=base;function center(t){return A(base,R(a,lean*t*t,h*t))}for(let j=1;j<=ns;j++){let t=j/ns,p=center(t);tube(prev,p,(spice?.032:bar?.018:.016)*(1-.86*(j-1)/ns),(spice?.032:bar?.018:.016)*(1-.86*t),wood);prev=p}let nb=dc([6,5,3][L],2);for(let j=0;j<nb;j++){let t=.28+.64*j/nb,p=center(t),az=a+(j%2?1:-1)*(1+rand()*.6),len=W*(.18+.32*rand())*(1-.35*t),mid=A(p,R(az,len*.5,h*.11)),end=A(p,R(az,len,h*.20));tube(p,mid,.007,.0035,wood);tube(mid,end,.0035,.0015,wood,4);if(mim)tube(mid,A(mid,R(az+1.4,.012,.009)),.0011,.0003,wood,3);
let n=dc([4,3,2][L],1);for(let k=0;k<n;k++){let f=(k+1)/(n+1),q=f<.5?A(p,M(S(mid,p),f*2)):A(mid,M(S(end,mid),(f-.5)*2)),aa=az+(k%2?1:-1)*(1.1+rand()*.4),z=A(q,R(aa,len*.36,.03+len*.14));tube(q,z,.0024,.0012,wood,3);if((!dry||bar)&&!(spice&&stage==='young')){let sz=(spice?.14:bar?.16:.09)*[1,1.2,1.45][L]*(.75+.4*rand());for(let v=0;v<[3,3,2][L];v++)leaf(A(q,M(S(z,q),(v+1)/[3,3,2][L])),aa+(v%2?1:-1)*1.14,sz);}if(!dry&&stage!=='leafy'&&k%2===0)bloomHead(z,aa);}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-mahonia-swaseyi",
  "scientific": "Mahonia swaseyi",
  "common": "Texas Barberry",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MASW",
  "morphology": "Evergreen shrub with spine-toothed leathery pinnate leaflets, yellow flowers and reddish fruit.",
  "notes": "Wildflower Center expert response 3–6 ft height; spread unknown. Preserve Mahonia swaseyi palette name despite alternate Berberis treatment. No verified continuous colony mechanism. Original stylized geometry; LOD leaves enlarged illustratively. County BONAP not independently rechecked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Mature foliage / flowers",
    "fall": "Fruit / fall foliage",
    "dry": "Evergreen winter foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent basal woody stems, branch counts and lateral shoot counts; species-specific leaf architecture retained across LODs.",
  "growthProfile": {
    "scientific": "Mahonia swaseyi",
    "habit": "Dense evergreen pinnate-leaved shrub",
    "reference": {
      "height": [
        3,
        6
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 4.5,
      "initialHeight": 1,
      "initialSpread": 0.9,
      "heightYears": 7,
      "spreadYears": 7
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MASW"
      ],
      [
        "Wildflower Center expert response",
        "https://www.wildflower.org/expert/show.php?frontpage=true&id=5163"
      ],
      [
        "NPSOT (Berberis swaseyi synonym)",
        "https://www.npsot.org/posts/native-plant/berberis-swaseyi/"
      ]
    ],
    "note": "Wildflower Center expert response 3–6 ft height; spread unknown. Preserve Mahonia swaseyi palette name despite alternate Berberis treatment. No verified continuous colony mechanism. Stock, design and timing estimates, not field measurements."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 110731,
      "medium": 48704,
      "low": 7083
    },
    "young": {
      "high": 136651,
      "medium": 58784,
      "low": 8703
    },
    "mature": {
      "high": 136651,
      "medium": 58784,
      "low": 8703
    },
    "fall": {
      "high": 128011,
      "medium": 54864,
      "low": 7983
    },
    "dry": {
      "high": 110731,
      "medium": 48704,
      "low": 7083
    }
  },
  "tests": "Actual repo validators: 75 base, 150 development, profile errors 0; shared profile/proposed database true; visual review pending. []"
};
