// MIT original procedural geometry. No copied source images.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":60,"w":25,"type":"cypress"};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,conifer=cfg.type==='cypress',compound=cfg.type==='eve'||cfg.type==='buckeye',wood=conifer?[.37,.27,.18]:cfg.type==='viburnum'?[.34,.28,.23]:[.40,.34,.28],green=fall?(conifer?[.66,.34,.15]:cfg.type==='viburnum'?[.54,.19,.23]:[.68,.57,.19]):cfg.type==='viburnum'?[.18,.35,.19]:[.31,.47,.24];
 function foliage(base,a,size){const col=tone(green,j(.76,1.18));if(conifer){const len=size*j(.55,.85),tip=add(base,rad(a,len,-len*.10));tube(base,tip,.013,.004,wood,3);const n=[6,8,10][L];for(let k=1;k<=n;k++){let t=k/(n+1),p=add(base,mul(sub(tip,base),t)),l=len*.20*Math.sin(Math.PI*t)**.6;for(let side of [-1,1])leaf(p,a+side*1.1,l,l*.12,.08,col);}}else if(compound){const len=size*j(.6,.9),tip=add(base,rad(a,len,.12*len));tube(base,tip,.007,.002,green,3);const n=cfg.type==='eve'?4:3;for(let k=1;k<=n;k++){let p=add(base,mul(sub(tip,base),k/(n+1)));for(let side of [-1,1])leaf(p,a+side*.95,len*.32,len*(cfg.type==='eve'?.105:.13),j(-.1,.3),col,cfg.type==='buckeye');}leaf(tip,a,len*.30,len*.11,.12,col,cfg.type==='buckeye');}else{for(let k=0;k<2;k++)leaf(base,a+k*Math.PI,size*.66,size*.24,.25,col,true);}}
 function reproductive(o,a,size){if(cfg.type==='eve'){if(bloom){for(let k=0;k<5;k++){let p=add(o,rad(a,.035*k,-.052*k));flower(p,a+k,size*.18,[.87,.62,.72]);}}else if(fall||dry){let last=o;for(let k=0;k<5;k++){let p=add(o,rad(a,.015*k,-.044*(k+1)));tube(last,p,.007,.007,[.19,.14,.12],3);berry(p,.020,.025,[.19,.13,.10]);last=p;}}}else if(cfg.type==='buckeye'){if(bloom){for(let k=0;k<5;k++){let p=add(o,rad(a+k*2.4,.065,.035*(k%2)));flower(p,a+k,size*.16,[.82,.31,.52],4);}}else if(fall||dry){for(let k=0;k<3;k++)berry(add(o,rad(a+k*tau/3,.026,-.03)),.035,.052,[.42,.26,.12]);}}else if(cfg.type==='viburnum'){if(bloom||fall){for(let k=0;k<7;k++){let p=add(o,rad(k*2.4,.08*Math.sqrt((k+1)/7),.045));if(fall)berry(p,.014,.02,[.14,.17,.29]);else flower(p,a,.020,[.94,.94,.82]);}}}else if(fall||stage==='mature'){berry(o,.037,.040,fall?[.34,.24,.15]:[.36,.48,.26]);}}
 const trunks=conifer?1:cfg.type==='buckeye'?1+Math.floor(d*3.9):cfg.type==='viburnum'?1+Math.floor(d*2.9):1+Math.floor(d*1.9);
 for(let t=0;t<trunks;t++){const a=t*2.4+j(-.25,.25),base=rad(a,t?R*.035:0,0),h=H*(.72+.28*d)*(t?j(.72,.94):1),tip=add(base,rad(a,t?R*.24:conifer?R*.012:R*.07,h));let prev=base;const joints=conifer?9:6,rootW=R*(conifer?.14:.074)/(1+.24*t);for(let k=1;k<=joints;k++){let u=k/joints,p=add(base,mul(sub(tip,base),u));tube(prev,p,rootW*(1-(k-1)/joints*.93),rootW*(1-u*.93),wood,[5,7,9][L]);prev=p;}
 const n=Math.round((conifer?[15,22,28][L]:[7,10,14][L])*(.36+.64*d));for(let i=0;i<n;i++){let u=(i+.5)/n,angle=i*2.39996+t*1.8+j(-.22,.22),y=conifer?.13+.81*u:.36+.56*u,start=add(base,mul(sub(tip,base),y)),shape=conifer?(1-u)**.64:Math.sin(Math.PI*(.15+.80*u))**.65,reach=R*shape*j(.70,1.02)*(.63+.37*d)/(1+.24*t),end=add(start,rad(angle,reach,conifer?reach*.17:reach*j(.25,.65)));tube(start,end,rootW*.24*(1-.5*u),rootW*.055,wood,[4,5,6][L]);const bN=Math.round((conifer?[3,4,5][L]:[2,3,4][L])*(.5+.5*d));for(let b=0;b<bN;b++){let q=(b+1)/(bN+1),origin=add(start,mul(sub(end,start),q)),az=angle+(b%2?1:-1)*j(.5,1.15),length=reach*(1-.55*q)*j(.18,.40),e=add(origin,rad(az,length,length*j(.08,.4)));tube(origin,e,rootW*.050,rootW*.012,wood,3);const fN=conifer?[4,5,6][L]:[2,3,4][L];for(let k=0;k<fN;k++){let p=add(origin,mul(sub(e,origin),(k+1)/fN)),az2=az+(k%2?1:-1)*j(.6,1.4);if(!dry)foliage(p,az2,(conifer?H*.043:R*.20)*j(.8,1.2));}if((bloom||fall||dry)&&r()<.30)reproductive(e,az,Math.min(.23,R*.12));}if(!dry){foliage(end,angle,conifer?H*.038:R*.20);if(conifer){const sprays=Math.round([2,3,4][L]*(.5+.5*d));for(let k=0;k<sprays;k++){const q=.24+.62*(k+1)/(sprays+1),o=add(start,mul(sub(end,start),q)),a2=angle+(k%2?1:-1)*j(.65,1.15);foliage(o,a2,H*.038*j(.8,1.2));}}}}}
 if(conifer){for(let k=0;k<7;k++){const a=k*tau/7,base=rad(a,R*.33,0),top=rad(a,R*.07,H*.07);tube(base,top,R*.045,R*.06,wood,5);}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-taxodium-distichum",
  "scientific": "Taxodium distichum",
  "common": "Bald Cypress",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TADI2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=TADI2",
  "notes": "Central leader, feathery flattened needle sprays, copper fall color and rounded cones. Basal buttresses; site-dependent knees omitted. Foliage geometry enlarged for visual coverage, fine features simplified. No colony-fill overlay; preserve existing native eligibility. Owner requested more branching and substantially fuller foliage: additional distributed scaffold branches, secondary twig fans and needle-bearing shoots on primary limbs; winter remains deciduous. Artistic density revision, not field measurement; re-review required.",
  "stageLabels": {
    "leafy": "Leafy crown",
    "young": "Early season",
    "mature": "Full crown / reproductive season",
    "fall": "Fall foliage and fruit",
    "dry": "Dormant branching"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Scaffold branch counts, subsidiary twig counts and crown dimensions change across developmental states; juvenile crown has fewer branches. Seasonal states independent. Revised denser crown retains independent developmental branch counts.",
  "growthProfile": {
    "scientific": "Taxodium distichum",
    "habit": "Tapering deciduous conifer",
    "reference": {
      "height": [
        50,
        75
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 60,
      "spread": 25,
      "initialHeight": 10,
      "initialSpread": 4,
      "heightYears": 35,
      "spreadYears": 40
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=TADI2"
      ]
    ],
    "note": "Published height from Wildflower Center; zero denotes unknown lower bound for stated upper limit. Spread range unverified. Existing palette targets retained; installation stock and timing are estimates, not measured rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 203288,
      "medium": 54800,
      "low": 18100
    },
    "young": {
      "high": 203288,
      "medium": 54800,
      "low": 18100
    },
    "mature": {
      "high": 203708,
      "medium": 55196,
      "low": 18220
    },
    "fall": {
      "high": 203708,
      "medium": 55196,
      "low": 18220
    },
    "dry": {
      "high": 1408,
      "medium": 944,
      "low": 550
    }
  },
  "tests": "Actual repository validators re-executed in connector: 75 base and 150 developmental cases passed; no warnings. Shared growth profile valid; visual and GPU review pending."
};
