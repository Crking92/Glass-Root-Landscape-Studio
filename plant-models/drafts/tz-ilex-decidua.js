// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=20*.3048,R=12.5*.1524,wood=[.49,.47,.42],green=fall?[.57,.52,.19]:[.20,.39,.20],fruiting=fall||dry;
 // Fixed showcase of a pollinated female; seed varies architecture, not sex.
 function spray(o,a,len){const e=add(o,rad(a,len,j(-.06,.09)));tube(o,e,.003,.0009,wood,3);const n=[4,6,8][L];for(let k=1;k<=n;k++){let t=k/n,p=add(o,mul(sub(e,o),t)),az=a+(k%2?1:-1)*j(.9,1.6),size=j(.040,.068)*(L===0?1.7:L===1?1.25:1),q=add(p,rad(az,.006,.001));if(!dry){tube(p,q,.001,.0006,green,3);leaf(q,az,size,size*.24,.14,tone(green,j(.80,1.19)),L>0);}if(fruiting&&r()<.70){for(let c=0;c<(L===2?3:2);c++){let b=az+c*2.4,z=add(p,rad(b,j(.010,.022),j(-.018,.016)));tube(p,z,.0009,.0006,wood,3);berry(z,(L===0?.006:.0045)*j(.85,1.15),L===0?.006:.0047,tone([.78,.12,.055],j(.78,1.18)));}}else if(bloom&&r()<.32){let z=add(p,rad(az,.012,.004));flower(z,az,.0045,[.91,.91,.77],4);}}}
 const trunks=1+Math.floor(d*3.9);for(let i=0;i<trunks;i++){const a=i*2.4+j(-.20,.20),root=rad(a,i?R*.11*Math.sqrt(i/trunks):0,.002),h=H*(.66+.34*d)*(i?j(.62,.91):1),lean=R*j(.09,.22)*(i?1:.25),bw=R*.041/(1+.22*i);let prev=root;const at=t=>add(root,rad(a,lean*t*t,h*t));for(let k=1;k<=7;k++){let t=k/7,p=at(t);tube(prev,p,bw*(1-.87*(k-1)/7),bw*(1-.87*t),tone(wood,j(.88,1.09)),[5,6,8][L]);prev=p;}
 const branches=Math.round([7,10,14][L]*(.38+.62*d));for(let k=0;k<branches;k++){let u=(k+.5)/branches,az=a+k*2.4+j(-.24,.24),p=at(.19+.76*u),reach=R*Math.sin(Math.PI*(.15+.80*u))*j(.70,1.04)*(.62+.38*d)/(1+.18*i),rise=reach*j(.12,.30),mid=add(p,rad(az,reach*.50,rise*.43)),e=add(p,rad(az,reach,rise)),w=bw*.31*(1-.5*u);tube(p,mid,w,w*.57,wood,5);tube(mid,e,w*.57,w*.12,wood,4);
 const subn=Math.round([3,4,6][L]*(.50+.50*d));for(let b=0;b<subn;b++){let t=(b+1)/(subn+1),o=t<.5?add(p,mul(sub(mid,p),t*2)):add(mid,mul(sub(e,mid),(t-.5)*2)),a2=az+(b%2?1:-1)*j(.55,1.25),len=reach*j(.18,.34)*(1-.45*t),q=add(o,rad(a2,len,len*j(.15,.36)));tube(o,q,w*.20,w*.04,wood,3);for(let s=0;s<[3,4,5][L];s++){let f=(s+1)/[3,4,5][L],z=add(o,mul(sub(q,o),f));spray(z,a2+(s%2?1:-1)*j(.65,1.35),Math.min(.23,len*.48)*j(.8,1.2));}}spray(e,az,Math.min(.24,reach*.25));}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-ilex-decidua",
  "scientific": "Ilex decidua",
  "common": "Possumhaw",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ILDE",
  "morphology": "https://plants.ces.ncsu.edu/plants/ilex-decidua/",
  "notes": "Gray horizontal branchlets, obovate crenate foliage, small pale four-part flowers, yellow autumn color and persistent red drupes. Fruit shown as a pollinated female showcase, not a prediction for all individuals; species is dioecious, male trees lack fruit and females require pollination. No sex setting in current renderer. Leaf and fruit sizes enlarged for low detail; fine features simplified. No verified continuous mat mechanism; no colony overlay. Existing nativity unchanged.",
  "stageLabels": {
    "leafy": "Leafy deciduous crown",
    "young": "Spring flowers",
    "mature": "Full leafy crown",
    "fall": "Yellow leaves and female fruit",
    "dry": "Leafless female with persistent fruit"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Trunk number, scaffold branches, branchlet density and crown extent change with development. Season independent.",
  "growthProfile": {
    "scientific": "Ilex decidua",
    "habit": "Deciduous twiggy multi-stem shrub or small tree",
    "reference": {
      "height": [
        15,
        30
      ],
      "spread": [
        10,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 20,
      "spread": 12.5,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 15,
      "spreadYears": 18
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ILDE"
      ],
      [
        "University of Florida IFAS Extension",
        "https://ask.ifas.ufl.edu/publication/ST302"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/ilex-decidua/"
      ]
    ],
    "note": "WFC height 15–30 ft, UF IFAS cultivated spread 10–15 ft and height 10–15 ft. Existing 20 x 12.5 ft design retained. Stock and times estimated; pollinated female display conditional, not guaranteed."
  },
  "ready": false,
  "triangleCounts": {
    "leafy": {
      "high": 236096,
      "medium": 55056,
      "low": 16408
    },
    "young": {
      "high": 270784,
      "medium": 65208,
      "low": 19232
    },
    "mature": {
      "high": 270784,
      "medium": 65208,
      "low": 19232
    },
    "fall": {
      "high": 760922,
      "medium": 156720,
      "low": 44488
    },
    "dry": {
      "high": 538498,
      "medium": 108444,
      "low": 30148
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues [\"fall/high/42: triangle budget exceeded\",\"fall/high/73: triangle budget exceeded\",\"fall/high/104: triangle budget exceeded\",\"fall/high/135: triangle budget exceeded\",\"fall/high/166: triangle budget exceeded\",\"1: fall/high/42: triangle budget exceeded\",\"1: fall/high/73: triangle budget exceeded\"]. Browser review pending."
};
