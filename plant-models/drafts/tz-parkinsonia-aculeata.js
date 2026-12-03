// Original MIT procedural tree, Y-up meters. Canopy foliage proxies represent groups of leaves.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,R)=>[Math.cos(z)*R,y,Math.sin(z)*R],dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature'||young,kind='retama',ret=kind==='retama',syc=kind==='sycamore',plum=kind==='plum',H=6.8580000000000005,W=3.048;
const bark=ret?[.36,.49,.23]:syc?[.69,.65,.54]:[.37,.30,.27],fol=fall?(syc?[.64,.50,.22]:[.60,.43,.25]):ret?[.45,.58,.25]:[.25,.43,.20];
function wood(x,y,ra,rb){if(!syc){tube(x,y,ra,rb,bark,q+3);return;}for(let j=0;j<3;j++){let p=add(x,mul(sub(y,x),j/3)),v=add(x,mul(sub(y,x),(j+1)/3)),r0=ra+(rb-ra)*j/3,r1=ra+(rb-ra)*(j+1)/3;tube(p,v,r0,r1,[[.76,.72,.64],[.57,.56,.46],[.46,.43,.35],[.86,.83,.74]][Math.floor(r()*4)],q+3);}}
function panel(p,z,L,c,lobe=false){let mid=add(p,pol(z,L*.08,L*.42)),tip=add(p,pol(z,L*.04,L)),l=add(mid,pol(z+1.57,0,L*.27)),h=add(mid,pol(z-1.57,0,L*.27));if(lobe){let v=[[-.15,.05],[-.40,.25],[-.19,.43],[-.42,.67],[-.12,.60],[0,1],[.12,.60],[.42,.67],[.19,.43],[.40,.25],[.15,.05]],last=p;for(let t of v){let x=add(p,add(pol(z,L*.07,t[1]*L),pol(z+1.57,0,t[0]*L)));tri(mid,last,x,c);last=x;}tri(mid,last,p,c);}else{tri(p,l,mid,c);tri(p,mid,h,c);tri(mid,l,tip,c);tri(mid,tip,h,mul(c,.9));}}
function flower(p,R){let col=ret?[.98,.78,.09]:[.97,.95,.90];berry(p,R*.12,[.84,.69,.22],4);for(let i=0;i<5;i++){let z=i*T/5,mid=add(p,pol(z,R*.10,R*.60)),tip=add(p,pol(z,R*.04,R)),l=add(mid,pol(z+1.57,0,R*.29)),h=add(mid,pol(z-1.57,0,R*.29)),c=ret&&i===0?[.94,.45,.08]:col;tri(p,l,mid,c);tri(p,mid,h,c);tri(mid,l,tip,c);tri(mid,tip,h,c);}}
function spray(p,s){for(let k=0;k<n(3,4+q*2);k++){let t=k*2.39996+r()*.3,root=add(p,pol(t,(r()-.42)*s*.85,s*.74*Math.sqrt(r()))),L=s*(.32+r()*.30),c=mul(fol,.8+r()*.32);
if(ret){let e=add(root,pol(t,-L*.65,L*.70));tube(root,e,L*.009,L*.003,[.42,.55,.25],3);if(!dry&&!fall)for(let j=1;j<=q+2;j++){let v=add(root,mul(sub(e,root),j/(q+3)));for(let sign of [-1,1])panel(v,t+sign*1.2,L*.14,c);}if(k%4===0&&bloom)flower(root,L*.08);else if(k%5===0&&fall){let prev=root;for(let j=1;j<=4;j++){let v=add(root,pol(t,-L*.18*j,L*.09*j));tube(prev,v,L*.013*(j%2?.8:1.3),L*.011*(j%2?1.3:.8),[.56,.42,.22],3);prev=v;}}}
else if(plum&&young){flower(root,L*.13);if(k%3===0)flower(add(root,pol(t,.02,L*.15)),L*.11);}
else if(!dry){panel(root,t,L,c,syc);if(syc&&k%9===0&&(fall||bloom)){let v=add(root,[0,-L*.27,0]);tube(root,v,L*.005,L*.003,bark,3);berry(v,L*.065,fall?[.54,.42,.24]:[.44,.49,.24],5);}if(plum&&fall&&k%6===0)berry(add(root,[0,-L*.08,0]),L*.07,[.31,.15,.31],5);}
}}
const trunkH=H*(syc?.86:ret?.38:.52),trunkR=H*(syc?.024:ret?.012:.019),top=pol(.7,trunkH,H*.012);let prev=[0,0,0];for(let j=1;j<=7;j++){let t=j/7,v=mul(top,t);wood(prev,v,trunkR*(1-.88*(j-1)/7),trunkR*(1-.88*t));prev=v;}
const limbs=n(3,syc?11:ret?8:9);for(let i=0;i<limbs;i++){let z=i*2.39996+r()*.3,t=(i+.5)/limbs,baseY=H*(syc?.28+.48*t:ret?.10+.24*t:.22+.25*t),root=mul(top,baseY/trunkH),R=W*(syc?.35+.50*Math.sin(Math.PI*t):.47+.43*Math.sin(Math.PI*t)),mid=add(root,pol(z,H*(syc?.11:ret?.26:.24),R*.5)),end=add(root,pol(z,H*(syc?.16+.05*r():ret?.34+.05*r():.31+.07*r()),R));wood(root,mid,trunkR*.43*(1-.35*t),trunkR*.12);wood(mid,end,trunkR*.12,trunkR*.036);
let branches=n(2,3+q);for(let j=0;j<branches;j++){let u=(j+.7)/branches,k=z+(j%2?1:-1)*(.55+r()*.60),p=add(mid,mul(sub(end,mid),u)),v=add(p,pol(k,H*(ret?.04-.10*u:syc?.055:.06),W*(.11+r()*.09)));tube(p,v,trunkR*.064,trunkR*.013,bark,4);for(let f=0;f<n(2,1+q);f++){let b=add(p,mul(sub(v,p),(f+1)/(n(2,1+q)+1))),k2=k+f*2.4,e=add(b,pol(k2,H*(ret?-.035:.02),W*.08));tube(b,e,trunkR*.017,trunkR*.003,bark,3);if(!dry||ret)spray(e,W*(ret?.145:syc?.22:.19));if(ret&&q>1&&f%2===0)tube(b,add(b,pol(k2+1.7,-H*.003,W*.008)),trunkR*.009,0,[.42,.40,.22],3);}}}
if(syc&&!dry)spray(top,W*.21);return m.finish();
}

export const metadata={
  "id": "tz-parkinsonia-aculeata",
  "scientific": "Parkinsonia aculeata",
  "common": "Retama",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAAC3",
  "morphology": "Airy small tree, green branches, drooping ribbon rachillas with tiny paired leaflets, yellow flowers.",
  "notes": "No confirmed clonal spread; seed recruitment alone does not justify colony fill. Retain green branch color after leaflet loss. Grouped leaf proxies and simplified reproductive structures; bark approximation. No imported imagery or nativity changes. Reduced rachilla and twig proxy counts to lower mass-planting cost; true leaflet density and scale remain stylized.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Mature foliage",
    "fall": "Fruit / autumn",
    "dry": "Dormant / dry"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds scaffold branches, laterals, twigs and foliage/flower groups independently of scale.",
  "growthProfile": {
    "scientific": "Parkinsonia aculeata",
    "habit": "Airy small tree, green branches, drooping ribbon rachillas with tiny paired leaflets, yellow flowers.",
    "reference": {
      "height": [
        15,
        25
      ],
      "spread": [
        15,
        25
      ],
      "foliage": null
    },
    "design": {
      "height": 22.5,
      "spread": 20,
      "initialHeight": 5,
      "initialSpread": 2,
      "heightYears": 12,
      "spreadYears": 15
    },
    "sources": [
      [
        "UF IFAS",
        "https://ask.ifas.ufl.edu/publication/ST431"
      ],
      [
        "Texas A&M Forest Service",
        "https://texastreeid.tfs.tamu.edu/content/TreeDetails/?id=68"
      ],
      [
        "UT Austin PRC",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Parkinsonia%20aculeata.html"
      ]
    ],
    "note": "No confirmed clonal spread; seed recruitment alone does not justify colony fill. Retain green branch color after leaflet loss. Existing palette target retained; stock and timing estimates, not measured rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 90420,
      "medium": 37990,
      "low": 12344
    },
    "young": {
      "high": 106548,
      "medium": 44710,
      "low": 15928
    },
    "mature": {
      "high": 106548,
      "medium": 44710,
      "low": 15928
    },
    "fall": {
      "high": 22836,
      "medium": 13030,
      "low": 6200
    },
    "dry": {
      "high": 13620,
      "medium": 7270,
      "low": 3128
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions rerun after reducing rachilla and twig counts: 75 base, 150 developmental; strict profile valid; zero errors/warnings. Browser review pending."
};
