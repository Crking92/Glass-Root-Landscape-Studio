// Original MIT procedural botanical prototype. Metres; unsupported trailing form.
import {mesh} from '../mesh-toolkit.mjs';
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,mul,unit,tube,leaf,tri,berry}=m;
 const L=detail==='high'?3:detail==='medium'?2:1,D=Math.max(0,Math.min(1,development)),T=Math.PI*2;
 const dry=stage==='dry',fall=stage==='fall',flowering=stage==='mature'||stage==='young',young=stage==='young';
 const green=fall?[.48,.48,.25]:[.24,.46,.21],stem=dry?[.43,.35,.24]:[.36,.43,.22];
 const root=[0,.005,0],shoots=1+Math.floor(4*D+1e-9),nodes=5+Math.floor(17*D+1e-9);
 function cluster(at,az){
   const end=add(at,[.011*Math.cos(az),.012,.011*Math.sin(az)]);tube(at,end,.00065,.0004,stem,4);
   if(fall){const p=add(end,[.018*Math.cos(az),.013,.018*Math.sin(az)]),q=add(p,[.035*Math.cos(az),-.008,.035*Math.sin(az)]);tube(end,p,.0005,.0019,[.52,.46,.24],5);tube(p,q,.0019,.0002,[.49,.42,.23],5);return;}
   for(let k=0;k<(young?3:5+2*L);k++){
     const a=az+k*2.39996,p=add(end,[.008*Math.cos(a),.003+.004*r(),.008*Math.sin(a)]);tube(end,p,.00025,.00015,stem,3);
     berry(p,.0008,[.78,.81,.59],4);
     for(let j=0;j<5;j++){const b=a+j*T/5,u=[Math.cos(b),0,Math.sin(b)],v=[-Math.sin(b),0,Math.cos(b)],tip=add(p,add(mul(u,.0026),[0,-.0006,0])),mid=add(p,mul(u,.0014));tri(p,add(mid,mul(v,.0008)),tip,[.95,.94,.84]);tri(p,tip,add(mid,mul(v,-.0008)),[.95,.94,.84]);if(L>1)tri(mid,add(mid,[0,.0007,0]),add(mid,mul(u,.00055)),[1,.98,.89]);}
   }
 }
 function shoot(origin,az,n,R,H,phase,side=false){
  let prev=origin;
  for(let j=1;j<=n;j++){
   const t=j/(side?8:22),a=az+.45*Math.sin(t*6+phase),at=add(origin,[R*t*Math.cos(a),H*Math.sin(t*2.35)+.025*t,R*t*Math.sin(a)]);
   tube(prev,at,.0011*(1-.5*t),.001*(1-.55*t),stem,L+3);prev=at;
   if(!dry&&(!fall||j%3!==0))for(let k=0;k<2;k++){const b=a+Math.PI/2+k*Math.PI+j*.28,dir=unit([Math.cos(b),.12,Math.sin(b)]),base=add(at,mul(dir,.0035));tube(at,base,.0004,.0003,stem,3);leaf(base,dir,.018+.021*r(),.0024+.003*r(),green,L+2);}
   if((flowering||fall)&&j>=4&&j%3===1)cluster(at,a+Math.PI/2);
   if(!side&&j%6===0&&j<n)shoot(at,a+(j%2?-.9:.9),Math.min(8,2+Math.floor(6*D)),R*.30,H*.28,phase+1,true);
  }
 }
 for(let i=0;i<shoots;i++)shoot(root,i*2.39996+r()*.5,nodes,.65+r()*.35,.24+r()*.16,i);
 return m.finish();
}
export const metadata={
  "id": "tz-cynanchum-barbigerum",
  "scientific": "Cynanchum barbigerum",
  "common": "Cynanchum",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CYBA",
  "morphology": [
    "Slender twining or trailing perennial with opposite narrow leaves, small pale five-part flowers in axillary clusters, and narrow follicles."
  ],
  "notes": [
    "Original species-specific approximation of wiry trailing/twining shoots, opposite narrow leaves, axillary five-lobed pale flowers and narrow follicles. Unsupported trailing preview; no automatic climbing support or continuous colony fill. Regional source gives stem length, not vertical height. PlantNative gives supported spread of 2–4 ft; use this only as a conditional reference. The 1.5 × 6 ft trailing design is an editable estimate retained from the draft, distinct from supported spread. Source height unknown. Metastelma barbigerum is a taxonomic synonym; existing palette ID retained. Visual review pending."
  ],
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit",
    "dry": "Dry stems"
  },
  "growthArchitecture": true,
  "architectureNote": "Development adds basal shoots, successive nodes and laterals independently; not uniform scaling.",
  "growthProfile": {
    "scientific": "Cynanchum barbigerum",
    "habit": "Slender perennial twining vine with opposite leaves and axillary white flowers",
    "reference": {
      "height": null,
      "spread": [
        2,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 6,
      "initialHeight": 0.4,
      "initialSpread": 1,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "South Texas Flora",
        "https://stxflora.org/climbing-milkweed-thicket-threadvine-aphid-vine/"
      ],
      [
        "A.C. Gibson, Vascular Plants of Williamson County",
        "https://w3.biosci.utexas.edu/prc/K12/pdf/Cynanchum%20barbigerum%20barbigerum"
      ],
      [
        "PlantNative supported spread",
        "https://plantnative.org/native-plants/bearded-swallow-wort-cynanchum-barbigerum.htm"
      ]
    ],
    "note": "Original species-specific approximation of wiry trailing/twining shoots, opposite narrow leaves, axillary five-lobed pale flowers and narrow follicles. Unsupported trailing preview; no automatic climbing support or continuous colony fill. Regional source gives stem length, not vertical height. PlantNative gives supported spread of 2–4 ft; use this only as a conditional reference. The 1.5 × 6 ft trailing design is an editable estimate retained from the draft, distinct from supported spread. Source height unknown. Metastelma barbigerum is a taxonomic synonym; existing palette ID retained. Visual review pending."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 14720,
      "medium": 12420,
      "low": 10120
    },
    "young": {
      "high": 20895,
      "medium": 18595,
      "low": 15320
    },
    "mature": {
      "high": 35975,
      "medium": 29905,
      "low": 21560
    },
    "fall": {
      "high": 13160,
      "medium": 11380,
      "low": 9600
    },
    "dry": {
      "high": 2760,
      "medium": 2300,
      "low": 1840
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or warnings. Visual/browser review pending."
};
