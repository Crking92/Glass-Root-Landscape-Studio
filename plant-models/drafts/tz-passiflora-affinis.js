// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=15*.3048,R=3*.1524,stem=dry?[.46,.34,.20]:[.32,.43,.23],green=fall?[.47,.49,.25]:[.24,.45,.25];
 function trilobe(o,a,size){const v=rad(a,1,.15),u=rad(a+Math.PI/2,1,0),center=add(o,mul(v,size*.36)),p=add(o,mul(v,size*.18));tube(o,p,.0018,.0013,stem,3);const points=[[0,0],[-.44,.15],[-.72,.36],[-.74,.64],[-.55,.77],[-.32,.50],[-.20,.79],[0,1],[.20,.79],[.32,.50],[.55,.77],[.74,.64],[.72,.36],[.44,.15]].map(([x,y])=>add(add(o,mul(v,size*y)),mul(u,size*x)));let col=tone(green,j(.80,1.19));for(let k=0;k<points.length;k++)tri(center,points[k],points[(k+1)%points.length],tone(col,k%2?.92:1));if(L>0)for(let k of [3,7,11])tube(center,points[k],.0006,.0002,tone(col,1.20),3);}
 function tendril(o,a){let p=o;const n=[5,8,12][L];for(let k=1;k<=n;k++){let t=k/n,q=add(o,rad(a,.050*t,.035*t));q=add(q,rad(a+t*tau*1.7,.014*(1-.35*t),.009*Math.sin(t*tau*1.7)));tube(p,q,.0011,.00065,stem,3);p=q;}}
 function reproductive(o,a){const p=add(o,rad(a,.026,.012));tube(o,p,.0013,.0008,stem,3);if(fall||dry){berry(add(p,[0,-.008,0]),.006,.007,[.18,.10,.22]);return;}for(let k=0;k<3;k++)leaf(p,a+k*2.4,.004,.001,.4,green);flower(p,a,.014,[.76,.83,.38],5);flower(add(p,[0,.001,0]),a+.628,.010,[.88,.91,.52],5);for(let k=0;k<[12,18,24][L];k++){let az=a+k*tau/[12,18,24][L],q=add(p,rad(az,.010,.0035));tube(p,q,.0005,.00035,[.87,.90,.55],3);berry(q,.0008,.00075,[.92,.92,.62]);}let q=add(p,[0,.010,0]);tube(p,q,.0018,.0013,[.65,.71,.25],4);for(let k=0;k<5;k++)berry(add(q,rad(a+k*tau/5,.004,0)),.002,.001,[.88,.76,.27]);for(let k=0;k<3;k++)berry(add(q,rad(a+k*tau/3,.003,.005)),.0013,.0013,[.74,.78,.32]);}
 const stems=1+Math.floor(d*([3,5,7][L]-1)),nodes=Math.round([13,19,27][L]*(.43+.57*d));for(let i=0;i<stems;i++){let a=i*2.39996+j(-.2,.2),h=H*j(.66,.95)*(.40+.60*d),r0=R*j(.25,.70),prev=rad(a,.015*i,.003);for(let k=1;k<=nodes;k++){let t=k/nodes,az=a+Math.sin(t*6+i)*.52,p=rad(az,r0*(.28+.72*t),h*t);tube(prev,p,.004*(1-.62*t),.004*(1-.64*t),stem,4);if(!dry){let side=a+k*2.4;trilobe(p,side,j(.065,.108)*(L===0?1.14:1));if(k%2===0)tendril(p,side+1.3);if(k>2&&k<nodes&&r()<.18+.43*d){let q=add(p,rad(side,j(.10,.20),j(.05,.12)));tube(p,q,.002,.001,stem,3);trilobe(q,side+.7,j(.060,.095));trilobe(add(p,mul(sub(q,p),.55)),side-1.2,.076);if((bloom||fall)&&r()<.52)reproductive(q,side);}if((bloom||fall)&&k%3===0)reproductive(p,side);}else if(k%5===0)reproductive(p,a);prev=p;}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-passiflora-affinis",
  "scientific": "Passiflora affinis",
  "common": "Yellow Passionflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAAF",
  "morphology": "https://www.npsot.org/posts/native-plant/passiflora-affinis/",
  "notes": "Exact palette identity retained; preferred common name Bracted Passionflower, distinct from P. lutea. Tendril-climbing stems, broad deeply three-lobed rounded leaves, small green-yellow flowers with narrow bracts and club-tipped outer corona filaments, purple-black berries. Upright geometry assumes a support, not a freestanding shrub; support not included. Leaf and flower detail simplified for scale. No verified continuous low-mat spread, no colony overlay.",
  "stageLabels": {
    "leafy": "Leafy climbing stems",
    "young": "Early bloom",
    "mature": "Flowering vine",
    "fall": "Dark berries",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development independently increases climbing stem count, node count, lateral branch probability, height and leaf number; season independent.",
  "growthProfile": {
    "scientific": "Passiflora affinis",
    "habit": "Tendril-climbing perennial vine",
    "reference": {
      "height": [
        0,
        15
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 3,
      "initialHeight": 2,
      "initialSpread": 0.75,
      "heightYears": 4,
      "spreadYears": 4
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=PAAF"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/passiflora-affinis/"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=250100988"
      ]
    ],
    "note": "WFC reports climbing stems about 15 ft long or longer; actual vertical height depends on support, zero is unknown lower bound of typical upper length. Spread unverified. Existing palette height/spread targets retained; initial stock and timing are estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 24184,
      "medium": 10794,
      "low": 2506
    },
    "young": {
      "high": 91936,
      "medium": 35092,
      "low": 9694
    },
    "mature": {
      "high": 91936,
      "medium": 35092,
      "low": 9694
    },
    "fall": {
      "high": 25926,
      "medium": 11484,
      "low": 2774
    },
    "dry": {
      "high": 2142,
      "medium": 1030,
      "low": 420
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
