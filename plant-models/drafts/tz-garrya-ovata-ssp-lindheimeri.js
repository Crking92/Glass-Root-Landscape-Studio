// Original MIT procedural geometry; Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,R)=>[Math.cos(z)*R,y,Math.sin(z)*R],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature';

const female=(seed>>>0)%2===1,wood=[.39,.27,.22],g=[.22,.37,.19],W=1.02,H=2.45;
function elliptic(p,z,L,c){let prev=null,k=q+1;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(.17*t+.08*Math.sin(Math.PI*t)),L*t)),w=L*.24*Math.pow(Math.sin(Math.PI*t),.72),l=add(mid,pol(z+1.57,-w*.2,w)),h=add(mid,pol(z-1.57,-w*.2,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,mul(c,.91));tri(prev[1],h,mid,mul(c,.91));}prev=[l,mid,h];}}
function tassel(p,z){const len=female?.025:.047+r()*.026;let prev=p;for(let j=1;j<=q+4;j++){let t=j/(q+4),v=add(p,pol(z,-len*t,.008*t*t));tube(prev,v,.0008,.0004,[.46,.48,.29],3);for(let side of [-1,1]){let x=add(v,pol(z+side*1.6,0,.0028));berry(x,female?.0024:.0027,[.63,.66,.36],4);}prev=v;}}
const count=n(3,7+q);for(let i=0;i<count;i++){let z=i*2.39996+r()*.2,H0=H*(.52+.35*r()),R=W*(.26+.38*r()),root=pol(z,0,.04*a),mid=add(root,pol(z,H0*.46,R*.40)),tip=add(root,pol(z,H0,R*.8));tube(root,mid,.027,.012,wood,q+3);tube(mid,tip,.012,.0025,wood,q+3);
for(let j=0;j<n(2,3+q);j++){let u=(j+.55)/(n(2,3+q)+.4),p=u<.5?add(root,mul(sub(mid,root),u*2)):add(mid,mul(sub(tip,mid),(u-.5)*2)),k=z+(j%2?1:-1)*(.65+r()*.8),e=add(p,pol(k,.18+r()*.26,W*(.20+.23*Math.sin(Math.PI*u))));tube(p,e,.006,.0016,wood,4);
for(let f=0;f<n(2,3+q);f++){let v=add(p,mul(sub(e,p),(f+1)/(n(2,3+q)+1))),k2=k+f*2.39996,w=add(v,pol(k2,.07+r()*.055,.11+r()*.06));tube(v,w,.0019,.0007,wood,3);for(let h=0;h<n(2,2+q);h++){let x=add(v,mul(sub(w,v),(h+1)/(n(2,2+q)+1)));for(let side of [-1,1]){let k3=k2+side*1.3+h*.6,c=mul(g,.83+r()*.3);elliptic(x,k3,.046+r()*.017,c);}if(h===1&&f%2===0){if(bloom)tassel(x,k2);else if(fall&&female){let y=add(x,[0,-.026,0]);tube(x,y,.001,.0006,wood,3);for(let m0=0;m0<3;m0++)berry(add(y,pol(m0*2.4,-.007*m0,.004)),.0048,[.24,.29,.43],5);}}}}}}

return m.finish();
}

export const metadata={
  "id": "tz-garrya-ovata-ssp-lindheimeri",
  "scientific": "Garrya ovata ssp. lindheimeri",
  "common": "Mexican Silktassel",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GAOVL",
  "morphology": "Dense evergreen shrub with opposite leathery elliptic leaves, pendulous green flower clusters and blue fruit.",
  "notes": "Austin guide provides height/spread 5–11 ft; WFC notes tree form can reach 15 ft. Dioecious; seed parity selects illustrative sex, male plants do not fruit. UT Hays Flora reports bird-dispersed seed volunteers, not confirmed clonal spread. No colony overlay. Original procedural approximation; leaf and reproductive details simplified; seasonal states illustrative. No imported imagery or nativity changes. Reduced twig count and leaf tessellation for mass planting; actual silhouette and foliage fullness remain subject to visual review.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Evergreen / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds woody basal scaffold stems, laterals, leaf pairs and flower clusters. Seed-dependent sex remains constant across age and season.",
  "growthProfile": {
    "scientific": "Garrya ovata ssp. lindheimeri",
    "habit": "Dense evergreen shrub with opposite leathery elliptic leaves, pendulous green flower clusters and blue fruit.",
    "reference": {
      "height": [
        5,
        11
      ],
      "spread": [
        5,
        11
      ],
      "foliage": null
    },
    "design": {
      "height": 9,
      "spread": 7,
      "initialHeight": 0.8,
      "initialSpread": 0.8,
      "heightYears": 8,
      "spreadYears": 9
    },
    "sources": [
      [
        "City of Austin",
        "https://www.austintexas.gov/watershed-protection/plant-guide/silktassel-mexican"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=gaovl"
      ],
      [
        "UT Austin Hays Flora",
        "https://w3.biosci.utexas.edu/prc/HaysFlora/uts/garrya.html"
      ]
    ],
    "note": "Austin guide provides height/spread 5–11 ft; WFC notes tree form can reach 15 ft. Dioecious; seed parity selects illustrative sex, male plants do not fruit. UT Hays Flora reports bird-dispersed seed volunteers, not confirmed clonal spread. No colony overlay. Existing palette targets preserved; installation stock and timing are editable design estimates, not measured growth rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 46080,
      "medium": 16290,
      "low": 4224
    },
    "young": {
      "high": 73800,
      "medium": 34110,
      "low": 11264
    },
    "mature": {
      "high": 73800,
      "medium": 34110,
      "low": 11264
    },
    "fall": {
      "high": 46080,
      "medium": 16290,
      "low": 4224
    },
    "dry": {
      "high": 46080,
      "medium": 16290,
      "low": 4224
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions rerun after reducing twig and leaf tessellation: 75 base, 150 developmental; strict profile valid; zero errors/warnings. Browser review pending."
};
