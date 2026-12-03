// Original MIT procedural geometry; Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,R)=>[Math.cos(z)*R,y,Math.sin(z)*R],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature';

const g=[.28,.43,.26],stem=dry?[.48,.36,.23]:[.35,.43,.24];
function blade(p,z,L,W){let k=q+5,prev=null;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.28*t+.08*Math.sin(Math.PI*t)),L*t)),w=W*Math.min(1,t*5)*Math.pow(1-t,.75)*(j%2?.83:1),l=add(mid,pol(z+1.57,-w*.20,w)),h=add(mid,pol(z-1.57,-w*.20,w));if(prev){tri(prev[0],prev[1],mid,g);tri(prev[0],mid,l,g);tri(prev[1],prev[2],h,mul(g,.88));tri(prev[1],h,mid,mul(g,.88));}prev=[l,mid,h];}}
function flower(p,z,R){const pink=(seed>>>0)%3===1,light=pink?[.97,.76,.82]:[.98,.96,.92],red=[.58,.09,.20],axis=pol(z,.55,.84),side=pol(z+1.57,0,1),up=[-.55*Math.cos(z),.84,-.55*Math.sin(z)];const pos=(x,y,d)=>add(p,add(add(mul(side,x),mul(up,y)),mul(axis,d)));
if(bloom){for(let j=0;j<5;j++){let k=j*T/5,prev=null;for(let u=0;u<=q+4;u++){let t=u/(q+4),rad=R*t,w=R*.52*Math.sin(Math.PI*t*.82),d=R*(.09*t+.12*t*t),c=t<.29?red:t<.43?[.82,.42,.51]:light,mid=pos(rad*Math.cos(k),rad*Math.sin(k),d),l=pos(rad*Math.cos(k)-w*Math.sin(k),rad*Math.sin(k)+w*Math.cos(k),d+.012*t),h=pos(rad*Math.cos(k)+w*Math.sin(k),rad*Math.sin(k)-w*Math.cos(k),d+.012*t);if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.97));tri(prev[1],h,mid,mul(c,.97));}prev=[l,mid,h];}}
let end=pos(0,0,R*.62);tube(p,end,R*.043,R*.025,[.89,.70,.58],q+4);for(let j=0;j<q*3+8;j++){let t=.22+.62*j/(q*3+8),k=j*2.4,v=pos(R*.065*Math.cos(k),R*.065*Math.sin(k),R*t*.62);berry(v,R*.017,[.96,.75,.19],4);}for(let j=0;j<5;j++){let k=j*T/5,v=pos(R*.067*Math.cos(k),R*.067*Math.sin(k),R*.68);tube(end,v,R*.012,R*.008,[.76,.24,.36],3);berry(v,R*.023,[.70,.19,.31],5);}}
else{let c=fall?[.48,.36,.20]:[.42,.32,.20],e=pos(0,0,.026);tube(p,e,.009,.004,c,6);for(let j=0;j<5;j++){let k=j*T/5,b=pos(.009*Math.cos(k),.009*Math.sin(k),.008),tip=pos(.003*Math.cos(k),.003*Math.sin(k),.032);tube(b,tip,.0015,.0007,[.60,.47,.27],3);}}}
for(let i=0;i<n(2,5+q*2);i++){let z=i*2.39996+r()*.25,root=pol(z,0,.03+.09*a*Math.sqrt(r())),H=.93+r()*.50,last=root,nodes=n(5,10);
for(let j=1;j<=nodes;j++){let t=j/nodes,p=add(root,pol(z,H*t,.18*t*t));tube(last,p,.006*(1-.7*(j-1)/nodes),.006*(1-.7*t),stem,5);let k=z+j*2.39996;if(!dry&&j<nodes){let v=add(p,pol(k,.025,.035));tube(p,v,.0018,.0009,stem,4);blade(v,k,.14*(1-.47*t),.055*(1-.35*t));}
if(t>.48&&j<nodes&&j%2===0){let v=add(p,pol(k,.10+r()*.06,.10));tube(p,v,.0026,.0011,stem,4);if(!dry)blade(v,k+1,.08,.032);if(stage!=='leafy'){let x=add(v,pol(k,.035,.035));tube(v,x,.0014,.0007,stem,4);flower(x,k,.077+r()*.023);}}last=p;}if(stage!=='leafy')flower(last,z,.082+r()*.02);}

return m.finish();
}

export const metadata={
  "id": "tz-hibiscus-moscheutos",
  "scientific": "Hibiscus moscheutos",
  "common": "Crimson-eyed Rose-mallow",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HIMO",
  "morphology": "Multi-stem wetland perennial, broad alternate leaves, large white-pink five-petaled flowers with crimson eye.",
  "notes": "NC State gives 2–6 ft height and 2–5 ft width under synonym Muenchhusia moscheutos; WFC notes up to 8 ft and local western subspecies complexity. Preserve species-level palette identity without new nativity claim. Clumping and division documented, not evidence of continuous creeping mat; local crown shoot increase only. No colony overlay. Original procedural approximation; fine organ details simplified; seasonal states illustrative. No imported imagery or nativity changes.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds perennial crown shoots, leafy nodes, side branches and flowers independently of scale; stems dry back seasonally.",
  "growthProfile": {
    "scientific": "Hibiscus moscheutos",
    "habit": "Multi-stem wetland perennial, broad alternate leaves, large white-pink five-petaled flowers with crimson eye.",
    "reference": {
      "height": [
        2,
        6
      ],
      "spread": [
        2,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 4,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=HIMO"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/muenchhusia-moscheutos/"
      ],
      [
        "NC State Wetland Guide",
        "https://harvest.cals.ncsu.edu/plantguidedb/index.cfm?ViewPlantID=10625"
      ]
    ],
    "note": "NC State gives 2–6 ft height and 2–5 ft width under synonym Muenchhusia moscheutos; WFC notes up to 8 ft and local western subspecies complexity. Preserve species-level palette identity without new nativity claim. Clumping and division documented, not evidence of continuous creeping mat; local crown shoot increase only. No colony overlay. Original palette targets retained; stock and timing are editable estimates, not measured rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 5456,
      "medium": 4068,
      "low": 2856
    },
    "young": {
      "high": 17512,
      "medium": 12690,
      "low": 8596
    },
    "mature": {
      "high": 17512,
      "medium": 12690,
      "low": 8596
    },
    "fall": {
      "high": 7018,
      "medium": 5346,
      "low": 3850
    },
    "dry": {
      "high": 2838,
      "medium": 2322,
      "low": 1806
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
