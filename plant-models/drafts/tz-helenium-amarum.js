// Original MIT procedural geometry; Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const m=mesh(seed),{random:r,add,sub,mul,tri,tube,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2,pol=(z,y,R)=>[Math.cos(z)*R,y,Math.sin(z)*R],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature';

const stem=dry?[.51,.41,.26]:[.37,.46,.21],g=[.31,.45,.22],dark=(seed>>>0)%4===1;
function narrow(p,z,L){let mid=add(p,pol(z,L*.32,L*.53)),tip=add(p,pol(z,L*.18,L)),w=.00065,l=add(mid,pol(z+1.57,0,w)),h=add(mid,pol(z-1.57,0,w));tri(p,l,mid,g);tri(p,mid,h,g);tri(l,tip,mid,g);tri(mid,tip,h,g);}
function head(p){let disc=dark?[.43,.24,.13]:[.78,.54,.08],R=.0055;for(let j=0;j<q+3;j++){let t=j/(q+3),u=(j+1)/(q+3),r0=R*Math.cos(t*Math.PI*.48),r1=R*Math.cos(u*Math.PI*.48);tube(add(p,[0,t*.005,0]),add(p,[0,u*.005,0]),r0,r1,bloom?disc:[.47,.36,.22],q+5);}if(bloom){for(let j=0;j<8;j++){let z=j*T/8,b=add(p,pol(z,0,.0047)),mid=add(p,pol(z,-.002,.008)),c=[.99,.77,.07],l=add(mid,pol(z+1.57,0,.0022)),h=add(mid,pol(z-1.57,0,.0022));tri(b,l,mid,c);tri(b,mid,h,c);for(let k=-1;k<=1;k++){let b0=add(mid,pol(z+1.57,0,k*.00125)),tip=add(b0,pol(z,-.004,.0036));tri(add(b0,pol(z+1.57,0,.0007)),tip,add(b0,pol(z-1.57,0,.0007)),c);}}}else for(let j=0;j<q+5;j++){let z=j*2.4,x=add(p,pol(z,.003,.004));tube(x,add(x,[0,.003,0]),.00025,.0001,[.62,.53,.36],3);}}
let root=[0,0,0],last=root,H=.28+r()*.15,nodes=n(5,11);for(let j=1;j<=nodes;j++){let t=j/nodes,p=[.018*t*t,H*t,.009*t];tube(last,p,.0025*(1-.7*(j-1)/nodes),.0025*(1-.7*t),stem,4);if(!dry)for(let k=0;k<2;k++)narrow(add(last,mul(sub(p,last),.3+.45*k)),(j*2+k)*2.4,.045*(1-.4*t));if(j>=Math.floor(nodes*.35)&&j<nodes){let z=j*2.39996+r()*.3,b=add(p,pol(z,.065+r()*.08,.055+r()*.075));tube(p,b,.0014,.0006,stem,4);for(let f=0;f<n(1,2+q);f++){let k=z+f*2.4,v=add(p,mul(sub(b,p),(f+1)/(n(1,2+q)+1))),e=add(v,pol(k,.025+r()*.025,.028));tube(v,e,.0007,.0003,stem,3);if(!dry){narrow(v,k+1,.035);narrow(add(v,mul(sub(e,v),.4)),k-1,.025);}if(stage!=='leafy')head(e);}if(stage!=='leafy')head(b);}last=p;}if(stage!=='leafy')head(last);

return m.finish();
}

export const metadata={
  "id": "tz-helenium-amarum",
  "scientific": "Helenium amarum",
  "common": "Southern Wild Hyacinth",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HEAM",
  "morphology": "Bushy upright annual with threadlike alternate leaves, raised yellow discs and drooping three-toothed yellow rays.",
  "notes": "Texas A&M describes 10–20 in tall annuals and all-yellow or red-brown-centered forms; Kew describes taprooted annual. Palette common name Southern Wild Hyacinth is erroneous; recommend coordinator change to Bitter Sneezeweed, retaining exact ID and scientific name. Seed recruitment only; no clonal fill. Development represents one growing season, not a multi-year individual; stock and timing illustrative. Original procedural approximation; fine organ details simplified; seasonal states illustrative. No imported imagery or nativity changes.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development increases upper branches, leaf nodes and flower count within one annual life cycle; no simulated individual longevity.",
  "growthProfile": {
    "scientific": "Helenium amarum",
    "habit": "Bushy upright annual with threadlike alternate leaves, raised yellow discs and drooping three-toothed yellow rays.",
    "reference": {
      "height": [
        0.8333333333333334,
        1.6666666666666667
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2,
      "initialHeight": 0.15,
      "initialSpread": 0.15,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Texas A&M AgriLife",
        "https://rangeplants.tamu.edu/plant/bitter-sneezeweed/"
      ],
      [
        "Kew Plants of the World Online",
        "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A118685-2/general-information"
      ]
    ],
    "note": "Texas A&M describes 10–20 in tall annuals and all-yellow or red-brown-centered forms; Kew describes taprooted annual. Palette common name Southern Wild Hyacinth is erroneous; recommend coordinator change to Bitter Sneezeweed, retaining exact ID and scientific name. Seed recruitment only; no clonal fill. Development represents one growing season, not a multi-year individual; stock and timing illustrative. Original palette targets retained; stock and timing are editable estimates, not measured rates."
  },
  "triangleCounts": {
    "leafy": {
      "high": 800,
      "medium": 688,
      "low": 576
    },
    "young": {
      "high": 7464,
      "medium": 5198,
      "low": 3480
    },
    "mature": {
      "high": 7464,
      "medium": 5198,
      "low": 3480
    },
    "fall": {
      "high": 7856,
      "medium": 5280,
      "low": 3348
    },
    "dry": {
      "high": 7448,
      "medium": 4936,
      "low": 3068
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
