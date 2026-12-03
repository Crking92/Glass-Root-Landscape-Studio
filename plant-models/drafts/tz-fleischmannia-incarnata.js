const pink=true;
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const green=dry?[.49,.39,.23]:fall?[.47,.46,.24]:pink?[.39,.56,.23]:[.33,.46,.29],stem=dry?[.48,.36,.21]:[.32,.43,.22],petal=[.82,.60,.76],tan=[.65,.53,.36];
function toothLeaf(p,a,len,w){let base=A(p,R(a,.012,.003)),old=base,ol=base,orr=base; tube(p,base,.0012,.0006,stem,3);let ns=[8,6,4][L];for(let j=1;j<=ns;j++){let t=j/ns,mid=A(base,R(a,len*t,.009*Math.sin(Math.PI*t))),width=w*Math.sin(Math.PI*t)**.8*(1.25-.6*t)*(j%2?1:.77),s=R(a+1.5708,width),l=A(mid,s),r=S(mid,s),ridge=A(mid,[0,.002,0]);tri(ol,l,ridge,green);tri(ol,ridge,old,green);tri(orr,old,ridge,M(green,.83));tri(orr,ridge,r,M(green,.83));ol=l;orr=r;old=ridge;}}
function tinyHead(p,az){let top=A(p,[0,.005,0]);tube(p,top,.0017,.0027,[.39,.49,.25],5);if(stage==='young'){berry(top,.003,[.59,.42,.55]);return}let n=[15,10,6][L];for(let j=0;j<n;j++){let a=j*2.399,r=.0025*Math.sqrt(j/n),z=A(top,R(a,r,.001)),q=A(z,[0,.0035,0]);if(fall||dry){tube(z,q,.00028,.00017,tan,3);for(let k=0;k<3;k++)tri(q,A(q,R(a+k*2.094,.003,.004)),A(q,R(a+k*2.094+.2,.003,.003)),[.84,.76,.60]);}else{let c=j%3?petal:[.92,.78,.84];tube(z,q,.0006,.0008,c,3);for(let k=0;k<3;k++)tri(q,A(q,R(k*2.094,.0014,.001)),A(q,R(k*2.094+.8,.0014,.001)),c);}}}
function blanket(p,a){let s=stage==='young'?.55:1,r=.018*s;berry(p,r*.45,[.29,.19,.12]);if(stage==='young'){for(let k=0;k<9;k++)blade(p,k*2.399,r*.8,r*.15,.005,[.40,.48,.24]);return}const nn=[46,28,16][L];for(let j=0;j<nn;j++){let az=j*2.399,f=(j+.5)/nn,rad=r*.68*Math.sqrt(f),q=A(p,R(az,rad,r*.60*Math.sqrt(1-f))),c=fall||dry?tan:j%4?[.38,.13,.095]:[.72,.39,.11];tube(q,A(q,[0,.003,0]),.00065,.001,c,3);if(fall||dry)tri(q,A(q,R(az,.002,.006)),A(q,R(az+.5,.002,.006)),[.82,.71,.49]);}if(fall||dry)return;let n=[15,12,10][L];for(let j=0;j<n;j++){let az=a+j*6.283/n,root=A(p,R(az,r*.5,.002)),m=A(p,R(az,r*1.06,.001)),tip=A(p,R(az,r*1.62,-.004)),w=R(az+1.5708,r*.23),w2=M(w,.83),l=A(m,w),rr=S(m,w),tl=A(tip,w2),tr=S(tip,w2),red=[.84,.16,.055],yellow=[.98,.73,.06];tri(root,l,m,red);tri(root,m,rr,red);tri(l,tl,m,yellow);tri(tl,tip,m,yellow);tri(m,tip,tr,yellow);tri(m,tr,rr,yellow);if(L===0){tri(tl,A(tl,R(az,.002)),tip,yellow);tri(tr,tip,A(tr,R(az,.002)),yellow);}}}
let n=dc((pink?[16,11,7]:[15,10,7])[L],2);
for(let i=0;i<n;i++){let a=i*2.399+rand()*.45,H=(pink?.69:.42)*(.66+.34*rand()),rad=(pink?.26:.27)*(.7+.3*rand()),base=R(a,.02+.04*rand()),ns=dc(pink?10:7,3),old=base;for(let j=1;j<=ns;j++){let t=j/ns,p=A(base,R(a,rad*t*t,H*t));tube(old,p,.003*(1-.72*(j-1)/ns),.003*(1-.72*t),stem,4);if(!dry&&j<ns){let len=(pink?.065:.073)*(1-.52*t)*(.75+.4*rand()),az=a+j*2.399;if(pink){toothLeaf(p,az,len,len*.32);toothLeaf(p,az+Math.PI,len,len*.32);}else blade(p,az,len,len*.14,.013,green);}if(j>=Math.max(2,ns-3)&&j<ns&&j%2===0){let az=a+j*2.399,b=A(p,R(az,(pink?.09:.10)*(1-.4*t),.07)),z=A(b,R(az,.035,.055));tube(p,b,.0016,.001,stem,3);tube(b,z,.001,.0007,stem,3);if(!dry){if(pink)toothLeaf(b,az,.033,.010);else blade(b,az,.039,.005,.01,green);}if(!pink&&stage!=='leafy')blanket(z,az);}old=p;}
if(stage!=='leafy'){if(pink){let nn=dc([6,5,4][L],2);for(let j=0;j<nn;j++){let az=a+j*2.399,z=A(old,R(az,.045*(.6+rand()*.4),.040-.009*rand()));tube(old,z,.001,.00055,stem,3);for(let k=0;k<[4,3,2][L];k++){let q=A(z,R(az+k*2.399,.014,.010+rand()*.008));tube(z,q,.00055,.0003,stem,3);tinyHead(q,az);}}}else blanket(old,a);}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-fleischmannia-incarnata",
  "scientific": "Fleischmannia incarnata",
  "common": "Pink Thoroughwort",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=FLIN2",
  "morphology": "Slender loosely spreading or ascending shoots, opposite deltoid serrated foliage, flat-topped arrays of many tiny pale pink-purple disk-only heads.",
  "notes": "SAWS gives 1–5 ft height and 1–3 ft width; upper heights may depend on neighboring support. Free-standing design target chosen below that maximum. Original WFC primary page was inaccessible; retain link but cite checked alternative sources. No documented rooting-at-nodes mechanism in these sources. Original procedural geometry; flower and leaf counts simplified. No imagery copied. BONAP county eligibility preserved, not reverified.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Flowering",
    "fall": "Ripened seeds",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent basal shoot counts, nodes, lateral branch counts and inflorescence subdivisions; not uniform scaling. Seasonal states separate from developmental stage.",
  "growthProfile": {
    "scientific": "Fleischmannia incarnata",
    "habit": "Loosely spreading or scandent perennial with opposite leaves and airy flower arrays",
    "reference": {
      "height": [
        1,
        5
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2.8,
      "spread": 2.5,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "San Antonio Water System",
        "https://www.gardenstylesanantonio.com/plants/pink-thoroughwort/"
      ],
      [
        "USGS Plants of Louisiana",
        "https://warcapps.usgs.gov/PlantID/Species/Details/3429"
      ],
      [
        "Missouri Plants",
        "https://www.missouriplants.com/Fleischmannia_incarnata_page.html"
      ],
      [
        "World Flora Online",
        "https://worldfloraonline.org/taxon/wfo-0000130680"
      ]
    ],
    "note": "SAWS gives 1–5 ft height and 1–3 ft width; upper heights may depend on neighboring support. Free-standing design target chosen below that maximum. Original WFC primary page was inaccessible; retain link but cite checked alternative sources. No documented rooting-at-nodes mechanism in these sources. Stock, timing and design target are editable estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 12416,
      "medium": 6864,
      "low": 3304
    },
    "young": {
      "high": 23744,
      "medium": 11484,
      "low": 4816
    },
    "mature": {
      "high": 70976,
      "medium": 24684,
      "low": 7392
    },
    "fall": {
      "high": 70976,
      "medium": 24684,
      "low": 7392
    },
    "dry": {
      "high": 60032,
      "medium": 18832,
      "low": 4732
    }
  },
  "tests": "Actual repo validators: 75 base, 150 development, profile errors 0; shared profile/proposed database true; visual review pending. []"
};
