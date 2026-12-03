// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=.55,R=.27,green=dry?[.51,.43,.27]:fall?[.43,.47,.27]:[.29,.44,.24],stem=tone(green,.90);
 function blade(o,a,len,w){const n=[4,6,9][L];let last=o;for(let k=1;k<=n;k++){let t=k/n,p=add(o,rad(a,len*.66*t*t,len*(t-.20*t*t)));tube(last,p,w*(1-.86*(k-1)/n),w*(1-.86*t),green,[3,4,5][L]);last=p;}}
 function head(o,a){const count=[7,10,15][L],col=bloom?[.47,.49,.26]:[.45,.27,.13];for(let k=0;k<count;k++){let z=k*2.39996+a,y=1-2*(k+.5)/count,rr=Math.sqrt(1-y*y),q=add(o,[Math.cos(z)*rr*.003,y*.003,Math.sin(z)*rr*.003]),axis=unit(sub(q,o)),end=add(q,mul(axis,.0045));tube(q,end,.001,.0006,col,3);if(L>0){for(let s=0;s<(L===2?6:3);s++){let az=z+s*tau/(L===2?6:3),p=add(q,rad(az,.0014,.001)),e=add(end,rad(az,.0010,.0008));tri(q,p,e,bloom?[.55,.54,.30]:[.57,.40,.23]);}}}}
 const count=Math.round([10,17,26][L]*(.23+.77*d));for(let i=0;i<count;i++){let a=i*2.39996+j(-.19,.19),radial=R*.83*Math.sqrt(i/Math.max(1,count-1))*(.42+.58*d),root=rad(a,radial,.002),h=H*j(.58,.91)*(.62+.38*d),reach=j(.012,.055),prev=root,nn=4+Math.floor(d*2);for(let k=1;k<=nn;k++){let t=k/nn,p=add(root,rad(a,reach*t*t,h*t));tube(prev,p,.0015*(1-.30*(k-1)/nn),.0015*(1-.30*t),stem,[3,4,5][L]);if(k<nn&&k>1){tube(p,add(p,[0,.010,0]),.0021,.0018,dry?[.53,.43,.26]:[.41,.48,.30],4);blade(p,a+k*2.4,j(.10,.20),L===0?.0019:.0012);}prev=p;}
 if(bloom||fall||dry){const n=Math.round([3,4,5][L]*(.70+.30*d));blade(prev,a+.8,.10,.0012);for(let k=0;k<n;k++){let az=a+k*2.4,q=add(prev,rad(az,j(.012,.031),j(.020,.047)*(1-.10*k)));tube(prev,q,.0009,.0005,stem,3);head(q,az);if(L>0&&k<2){let p=add(q,rad(az+.65,.011,.008));tube(q,p,.0006,.00035,stem,3);head(p,az+.65);}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-juncus-texanus",
  "scientific": "Juncus texanus",
  "common": "Texas Rush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=JUTE3",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pdf/Juncus%20texanus",
  "notes": "Cylindric green culms, 3–5 narrow cauline leaves with sheaths, terminal panicle of compact radiating heads on up to five ascending branches, green to chestnut fruiting heads. UT Williamson County flora documents dense clonal rhizomatous stands. Recommend bounded upright shoot colony overlay in suitable wet beds; illustrative additional capacity 0/.20/.55/.85/1/1 at installation/Y1/Y3/Y5/Y10/mature, not measured rates. No off-footprint expansion; no automatic dry-site establishment. Flower/capsule details simplified, low LOD blade width enlarged. Existing nativity unchanged.",
  "stageLabels": {
    "leafy": "Leafy green rush shoots",
    "young": "Green flowering heads",
    "mature": "Full terminal panicles",
    "fall": "Chestnut capsules",
    "dry": "Dry stand"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent rhizome-derived shoot number, occupied footprint, cauline leaf count and panicle branch count vary with development; season independent.",
  "growthProfile": {
    "scientific": "Juncus texanus",
    "habit": "Rhizomatous aquatic perennial forming dense upright stands",
    "reference": {
      "height": [
        0.8202099737532809,
        1.804461942257218
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2,
      "initialHeight": 0.35,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "University of Texas Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pdf/Juncus%20texanus"
      ],
      [
        "Kew Plants of the World Online",
        "https://powo.science.kew.org/taxon/132341-2"
      ]
    ],
    "note": "UT regional flora gives 25–55 cm (0.82–1.80 ft), spread unverified. Existing estimated 3 x 2 ft design retained for compatibility, recommend coordinator reduce typical new-placement height to 1.5 ft. Stock and timing estimates only. Actual geometry uses regional 55 cm height scale before renderer normalization."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 11752,
      "medium": 4624,
      "low": 1640
    },
    "young": {
      "high": 47944,
      "medium": 15232,
      "low": 3320
    },
    "mature": {
      "high": 47944,
      "medium": 15232,
      "low": 3320
    },
    "fall": {
      "high": 47944,
      "medium": 15232,
      "low": 3320
    },
    "dry": {
      "high": 47944,
      "medium": 15232,
      "low": 3320
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
