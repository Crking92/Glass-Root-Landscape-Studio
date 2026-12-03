// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":10.5,"w":8};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,wood=[.40,.33,.23],green=[.23,.41,.34],stalk=[.40,.48,.30];
 function blade(o,a,len,w,rise,dead){const side=rad(a+Math.PI/2,1,0),n=[4,7,10][L],col=tone(dead?[.54,.40,.24]:green,j(.83,1.17));let old=[o,o,o];for(let k=1;k<=n;k++){let t=k/n,p=add(o,rad(a,len*t*(dead?.45:1),rise*t-(dead?.50:.045)*t*t*len)),width=w*(1-t)**.62*(.40+.60*Math.sin(Math.PI*t)),l=add(add(p,mul(side,width)),[0,-width*.30,0]),rr=add(add(p,mul(side,-width)),[0,-width*.30,0]);for(let s=0;s<2;s++){let q=[l,p,rr];tri(old[s],q[s],q[s+1],col);tri(old[s],q[s+1],old[s+1],tone(col,s?.88:1));}old=[l,p,rr];}}
 const trunkH=H*(.12+.56*d),rootW=.11+.08*d,top=[R*.04,trunkH,0];let prev=[0,0,0];for(let i=1;i<=7;i++){let t=i/7,p=add(mul(top,t),rad(i*2.4,.015*Math.sin(Math.PI*t),0));tube(prev,p,rootW*(1-.46*(i-1)/7),rootW*(1-.46*t),tone(wood,j(.83,1.12)),[5,7,9][L]);if(L>0&&i>1)tube(add(prev,[0,.01,0]),add(prev,[0,.023,0]),rootW*(1-.46*t)*1.07,rootW*(1-.46*t),tone(wood,.72),7);prev=p;}
 const heads=1+Math.floor(d*2.95);for(let i=0;i<heads;i++){let a=i*2.39996+j(-.2,.2),base=i?add(top,rad(a,R*(.13+.07*i),-.12*i)):top;if(i)tube(add(top,[0,-.25,0]),base,rootW*.65,rootW*.38,wood,6);let count=Math.round([19,31,46][L]*(.46+.54*d));for(let k=0;k<count;k++){let t=(k+.5)/count,az=k*2.39996+j(-.12,.12),len=j(.60,.90)*(.65+.35*d)*(i?.88:1);blade(base,az,len*(.24+.76*t),j(.024,.040),len*(.95-1.08*t),false);}let n=Math.round([6,9,14][L]*(.35+.65*d));for(let k=0;k<n;k++)blade(add(base,[0,-.08,0]),k*2.4,j(.35,.58),.018,-.25,true);
 if((bloom||fall||dry)&&i===0){let len=.62+.30*d,end=add(base,[0,len,0]);tube(base,end,.018,.007,stalk,6);let n=Math.round([7,10,14][L]*(.65+.35*d));for(let k=0;k<n;k++){let t=(k+.3)/n,az=k*2.4,o=add(base,[0,len*(.37+.60*t),0]),p=add(o,rad(az,.20*(1-.65*t),.08));tube(o,p,.006,.002,stalk,4);for(let q=0;q<3;q++){let a2=az+q*2.4,b=add(p,rad(a2,.045,.025*q));tube(p,b,.002,.001,stalk,3);if(bloom){const tip=add(b,[0,-.035,0]);for(let f=0;f<6;f++){let z=f*tau/6,m=add(b,rad(z,.019,-.018)),u=rad(z+Math.PI/2,.007,0);tri(b,add(m,u),tip,[.93,.91,.83]);tri(b,tip,sub(m,u),[.86,.85,.77]);}}else berry(add(b,[0,-.032,0]),.015,.040,[.47,.36,.20]);}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-yucca-treculeana",
  "scientific": "Yucca treculeana",
  "common": "Spanish Dagger",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=YUTR",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=YUTR",
  "notes": "Woody trunk, branching near the crown, stiff pointed dark blue-green sword leaves with dead leaf skirt and dense cream flower panicle; long capsules approximated. No separate seed/offset colony assumed; branching heads are attached to trunk. Single-height normalization may compress flower stalk. Fine leaf edges and texture simplified.",
  "stageLabels": {
    "leafy": "Leafy form",
    "young": "Early bloom",
    "mature": "Flowering form",
    "fall": "Fruit / seed",
    "dry": "Dry season"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Trunk extension, branch-head number, rosette leaf counts and retained dead skirt increase independently; seasonal reproductive geometry separate.",
  "growthProfile": {
    "scientific": "Yucca treculeana",
    "habit": "Arborescent evergreen succulent with terminal rosettes",
    "reference": {
      "height": [
        0,
        20
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 10.5,
      "spread": 8,
      "initialHeight": 2,
      "initialSpread": 2,
      "heightYears": 15,
      "spreadYears": 10
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=YUTR"
      ]
    ],
    "note": "WFC documents height up to about 20 ft and leaves to 3 ft; zero is unknown lower limit. Spread not verified independently. Existing design targets retained; stock and growth timing are estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 6714,
      "medium": 3086,
      "low": 994
    },
    "young": {
      "high": 7594,
      "medium": 3718,
      "low": 1440
    },
    "mature": {
      "high": 7594,
      "medium": 3718,
      "low": 1440
    },
    "fall": {
      "high": 7594,
      "medium": 3718,
      "low": 1440
    },
    "dry": {
      "high": 7594,
      "medium": 3718,
      "low": 1440
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
