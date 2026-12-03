// MIT original procedural tree mesh
const cfg={"h":35,"w":23,"mode":"pers"};
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,T=2*Math.PI,H=cfg.h*.3048,W=cfg.w*.1524,M=cfg.mode,P=[],N=[],C=[];
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),a=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],m=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],sub=(p,q)=>a(p,m(q,-1)),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],u=p=>m(p,1/(Math.hypot(...p)||1)),rad=(q,x,y)=>[Math.cos(q)*x,y,Math.sin(q)*x],tone=(c,k)=>c.map(v=>Math.min(1,Math.max(0,v*k)));
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',female=(seed>>>0)%2===0,green=M==='ana'?(dry?[.23,.34,.21]:[.24,.40,.20]):fall?[.70,.49,.20]:[.31,.47,.23],wood=M==='ana'?[.39,.33,.26]:[.24,.23,.21];
 function tri(p,q,v,c){const n=u(cross(sub(q,p),sub(v,p)));if(Math.hypot(...n)<.5)return;for(const z of [p,q,v]){P.push(...z);N.push(...n);C.push(...c);}}
 function quad(p,q,v,w,c){tri(p,q,v,c);tri(p,v,w,c);}
 function tube(p,q,w,v,c,k=4){const f=u(sub(q,p)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=t=>a(m(x,Math.cos(t*T/k)),m(z,Math.sin(t*T/k))),cc=tone(c,i%2?.84:1.08);quad(a(p,m(off(i),w)),a(q,m(off(i),v)),a(q,m(off(i+1),v)),a(p,m(off(i+1),w)),cc);}}
 function leaf(p,q,len,w,shape='oval',rise=.24){const f=rad(q,1,rise),x=rad(q+T/4,1,0),n=shape==='holly'? [6,8,10][L]:[2,4,6][L],c=tone(green,j(.79,1.18));let prev=[p,p,p];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.66;if(shape==='holly')k*=i%2?1.23:.62;if(shape==='serrate')k*=i%2?1:.83;if(shape==='lobed')k*=.58+.42*Math.abs(Math.sin(t*3*Math.PI));const z=a(p,a(m(f,len*t),[0,len*.10*Math.sin(Math.PI*t),0])),edges=[a(z,a(m(x,-w*k),[0,-w*k*.3,0])),z,a(z,a(m(x,w*k),[0,-w*k*.3,0]))];quad(prev[0],edges[0],edges[1],prev[1],c);quad(prev[1],edges[1],edges[2],prev[2],tone(c,.88));prev=edges;}}
 function ball(p,x,y,c){const n=6+L*2;for(let i=0;i<n;i++){const q=a(p,rad(i*T/n,x,0)),v=a(p,rad((i+1)*T/n,x,0));tri(a(p,[0,y,0]),q,v,c);tri(a(p,[0,-y,0]),v,q,tone(c,.83));}}

 const an=M==='ana',scale=.60+.40*d,trunks=an?Math.round(2+3*d):1,levels=Math.round(4+3*d);
 const h=H*scale,w=W*(.60+.40*d),start=h*(an?.24:.31),leaflen=an?.088:.13;
 function fruit(p,q){if(an){for(let i=0;i<4+L;i++)ball(a(p,rad(q+i*2.4,.013+.009*(i%2),.008*(i%3))),.004,.004,[.94,.55,.09]);}
 else if(female){const at=a(p,rad(q,.025,-.042));tube(p,at,.002,.001,wood,3);ball(at,.023,.021,[.92,.50,.16]);for(let i=0;i<4;i++){const z=q+i*T/4,mid=a(at,rad(z,.016,.019)),tip=a(at,rad(z,.027,.018)),s=rad(z+T/4,.006,0);quad(a(at,[0,.020,0]),a(mid,s),tip,sub(mid,s),[.35,.33,.17]);}}}
 function flowers(p,q){if(an){for(let i=0;i<[4,7,10][L];i++){const z=q+i*2.399963,at=a(p,rad(z,.015+.009*(i%3),.009+.01*(i%2)));tube(p,at,.0008,.0003,wood,3);for(let n=0;n<5;n++){const ang=z+n*T/5,mid=a(at,rad(ang,.003,.001)),tip=a(at,rad(ang,.006,.002)),s=rad(ang+T/4,.002,0);quad(at,a(mid,s),tip,sub(mid,s),[.95,.94,.86]);}ball(at,.0017,.001,[.74,.69,.34]);}}
 else {const n=female?1:3;for(let i=0;i<n;i++){const at=a(p,rad(q+i*2.4,.015,-.013));tube(p,at,.001,.0006,wood,3);ball(at,.007,.009,[.83,.82,.57]);for(let k=0;k<4;k++){const z=k*T/4,mid=a(at,rad(z,.006,-.006)),tip=a(at,rad(z,.009,-.01)),s=rad(z+T/4,.003,0);quad(at,a(mid,s),tip,sub(mid,s),[.94,.88,.65]);}}}}
 // Primary bole and fluted secondary stems in anacua; persimmon has one upright leader.
 for(let i=0;i<trunks;i++){const q=i*2.399963,root=rad(q,an?h*.012:0,0),top=rad(q,an?w*.14:0,h*(an?.62:.92)),steps=levels+2;let prev=root;for(let k=1;k<=steps;k++){const t=k/steps,p=a(m(root,1-t),m(top,t));p[0]+=Math.cos(q+k*.7)*w*.018*Math.sin(Math.PI*t);p[2]+=Math.sin(q+k*.7)*w*.018*Math.sin(Math.PI*t);const radius=h*(an?.012:.022)*(1-.90*t);tube(prev,p,radius,radius*.83,wood,6+2*L);if(L>0&&!an&&k<steps*.55){const tiles=6+L*2;for(let n=0;n<tiles;n++){const z=n*T/tiles,mid=a(prev,m(sub(p,prev),.48)),radial=rad(z,radius*1.02,0),c=tone(wood,j(.70,1.2)),v=a(mid,radial),side=rad(z+T/4,radius*.24,0),up=[0,h*.007,0];quad(a(a(v,side),up),a(sub(v,side),up),sub(sub(v,side),up),sub(a(v,side),up),c);}}prev=p;}}
 const branches=Math.round((an?22:17)*(.35+.65*d)),forks=[2,3,4][L],clusters=[5,8,12][L];
 for(let b=0;b<branches;b++){const q=b*2.399963+j(-.24,.24),t=b/(branches-1),root=rad(q,an?w*.07:0,start+h*.36*t),extent=w*(an?Math.sin(Math.PI*(.18+.68*t)):(1-.62*t))*j(.72,1),end=a(root,rad(q,extent,h*j(.12,.23))),mid=a(root,rad(q,extent*.43,h*.075));tube(root,mid,h*.010*(1-.60*t),h*.006*(1-.5*t),wood,5+L);tube(mid,end,h*.006*(1-.50*t),h*.0014,wood,4+L);
 for(let k=0;k<forks;k++){const p=a(mid,m(sub(end,mid),(k+.6)/forks)),z=q+(k%2?1:-1)*j(.55,1.6),tip=a(p,rad(z,w*j(.07,.15),h*j(.035,.105)));tube(p,tip,h*.0019,h*.0004,wood,4);if(!dry||an){for(let n=0;n<clusters;n++){const at=a(p,m(sub(tip,p),(n+.5)/clusters)),ang=z+n*2.399963,leafroot=a(at,rad(ang,w*j(.025,.095),h*j(-.015,.035)));tube(at,leafroot,h*.0006,h*.00015,wood,3);const count=[5,7,10][L];for(let f=0;f<count;f++){const q2=ang+f*2.399963,pt=a(leafroot,rad(q2,w*j(.01,.045),h*j(-.016,.018)));leaf(pt,q2,leaflen*(L===0?2.1:L===1?1.5:1)*j(.8,1.2),leaflen*.38*(L===0?2.1:L===1?1.5:1),'oval',j(-.4,.5));}if(fall&&r()<.35)fruit(leafroot,ang);else if(bloom&&(stage==='mature'||n%3===0)&&r()<.45)flowers(leafroot,ang);}}
 }}
 // A few basal sprouts on older individuals, not an off-footprint colony simulation.
 if(d>.55){for(let n=0;n<(an?3:2);n++){const q=n*2.4,root=rad(q,w*.12,0),tip=a(root,rad(q,w*.04,h*.12));tube(root,tip,h*.0018,h*.0004,wood,4);if(!dry||an)for(let k=1;k<=5;k++)leaf(a(root,m(sub(tip,root),k/5)),q+k*2.4,leaflen,leaflen*.35);}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-diospyros-virginiana",
  "scientific": "Diospyros virginiana",
  "common": "Common Persimmon",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DIVI5",
  "morphology": "https://research.fs.usda.gov/silvics/common-persimmon",
  "notes": "Upright bole and tapered rounded crown, checkered dark bark approximation, simple ovate foliage, pale four-lobed flowers, orange fruit with persistent four-lobed calyx on deterministic female trees only. Root suckering documented by USFS; limited basal sprouts represented, no continuous mat or off-footprint recruitment. Typical 30–60 ft USDA Silvics (exceptional 70–80 ft); AgriLife reports 15–20 ft in older field sites. Low-detail foliage intentionally enlarged to approximate canopy density. No imported assets; visual/browser review pending. County BONAP not independently checked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seasonal foliage",
    "dry": "Leafless winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent changes in trunk, branch, node and basal sprout counts; season independent. Upright bole and tapered rounded crown, checkered dark bark approximation, simple ovate foliage, pale four-lobed flowers, orange fruit with persistent four-lobed calyx on deterministic female trees only. Root suckering documented by USFS; limited basal sprouts represented, no continuous mat or off-footprint recruitment. Typical 30–60 ft USDA Silvics (exceptional 70–80 ft); AgriLife reports 15–20 ft in older field sites.",
  "growthProfile": {
    "scientific": "Diospyros virginiana",
    "habit": "Deciduous tree, upright to rounded crown, capable of root sucker thickets",
    "reference": {
      "height": [
        30,
        60
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 35,
      "spread": 23,
      "initialHeight": 4,
      "initialSpread": 2.5,
      "heightYears": 30,
      "spreadYears": 35
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=DIVI5"
      ],
      [
        "US Forest Service Silvics",
        "https://research.fs.usda.gov/silvics/common-persimmon"
      ],
      [
        "Texas A&M AgriLife",
        "https://rangeplants.tamu.edu/plant/common-persimmon-eastern-persimmon/"
      ],
      [
        "USFS FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/diovir"
      ]
    ],
    "note": "Upright bole and tapered rounded crown, checkered dark bark approximation, simple ovate foliage, pale four-lobed flowers, orange fruit with persistent four-lobed calyx on deterministic female trees only. Root suckering documented by USFS; limited basal sprouts represented, no continuous mat or off-footprint recruitment. Typical 30–60 ft USDA Silvics (exceptional 70–80 ft); AgriLife reports 15–20 ft in older field sites. Spread not verified. Design, installation stock and growth timing are estimates, not observed rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 185898,
      "medium": 43578,
      "low": 6882
    },
    "young": {
      "high": 190386,
      "medium": 45648,
      "low": 7480
    },
    "mature": {
      "high": 198070,
      "medium": 49128,
      "low": 8910
    },
    "fall": {
      "high": 195554,
      "medium": 48048,
      "low": 8442
    },
    "dry": {
      "high": 1262,
      "medium": 1006,
      "low": 702
    }
  },
  "tests": "Actual repository functions: 75 base, 150 development; profile true, published schema true; []. Browser review pending."
};
