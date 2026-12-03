// MIT original procedural Texas gayfeather. Y-up meters. Exact taxon: Liatris punctata var. mucronata.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),P=[],N=[],C=[],T=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1)),rad=(a,k,y=0)=>[Math.cos(a)*k,y,Math.sin(a)*k],shade=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
 function tri(a,b,c,col){const n=cross(S(b,a),S(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...M(n,1/m));C.push(...col)}}
 function quad(a,b,c,e,col){tri(a,b,c,col);tri(a,c,e,col)}
 function tube(a,b,w,z,col,k=4){const v=U(S(b,a)),u=U(cross(v,Math.abs(v[1])>.92?[1,0,0]:[0,1,0])),s=cross(v,u),at=(p,r,i)=>A(p,A(M(u,r*Math.cos(i*T/k)),M(s,r*Math.sin(i*T/k))));for(let i=0;i<k;i++)quad(at(a,w,i),at(a,w,i+1),at(b,z,i+1),at(b,z,i),col)}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',flower=stage==='mature'||young,green=fall?[.47,.49,.23]:[.28,.44,.17],stem=dry?[.48,.38,.25]:fall?[.46,.39,.25]:[.36,.40,.22];
 const count=Math.round(2+([7,9,12][L]-2)*d),nodes=Math.round(11+([21,29,38][L]-11)*d),height=j(.48,.72);
 function leaf(p,a,len,w,up,col){const u=rad(a,1,0),v=rad(a+Math.PI/2,1),mid=A(p,A(M(u,len*.55),[0,len*up*.60,0])),tip=A(p,A(M(u,len),[0,len*up,0])),left=A(mid,M(v,w)),right=A(mid,M(v,-w)),ridge=A(mid,[0,w*.36,0]);tri(p,left,ridge,col);tri(left,tip,ridge,col);tri(p,ridge,right,shade(col,.86));tri(ridge,tip,right,shade(col,.86));tri(p,ridge,left,col);tri(left,ridge,tip,col);tri(p,right,ridge,col);tri(ridge,right,tip,col)}
 function tuft(p,a,kind,sz){const dir=rad(a,1),c=A(p,M(dir,.006*sz)),brown=[.42,.31,.20],bract=kind==='dry'?brown:[.35,.43,.19];tube(p,c,.0016*sz,.0042*sz,bract,4);const tip=A(c,A(M(dir,.006*sz),[0,.004*sz,0]));tube(c,tip,.0042*sz,.0023*sz,bract,5);if(kind==='bud')return;
 const florets=[4,5,8][L],color=kind==='dry'?[.72,.62,.46]:[.70,.26,.70];
 for(let k=0;k<florets;k++){const b=a+j(-1.6,1.6),o=A(tip,rad(b,.0016*sz,j(-.003,.003)*sz)),e=A(o,rad(b,j(.006,.010)*sz,j(.003,.010)*sz)),v=rad(b+Math.PI/2,.0014*sz),m=A(o,M(S(e,o),.65));quad(o,A(m,v),e,S(m,v),shade(color,j(.83,1.16)));if(L>0)tri(o,e,A(m,[0,.002*sz,0]),shade(color,1.08));}
 }
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.3,.3),base=rad(a,j(.012,.048)),h=height*j(.67,1.12),lean=j(.05,.23),at=t=>A(base,rad(a+.13*Math.sin(t*4),lean*t*t,h*t));let prev=base;
 for(let k=1;k<=10;k++){const p=at(k/10);tube(prev,p,.0028*(1-.72*(k-1)/10),.0028*(1-.72*k/10),stem,L===2?6:4);prev=p}
 if(!dry){const basal=stage==='leafy'?5:2;for(let k=0;k<basal;k++){const a2=a+k*2.4;leaf(base,a2,j(.10,.17),j(.0025,.0045),j(.25,.58),shade(green,j(.82,1.16)))}
 for(let k=0;k<nodes;k++){const t=.07+.86*k/(nodes-1);if(fall&&r()<.25)continue;const a2=a+k*2.4,p=at(t),len=j(.055,.105)*(1-.63*t);leaf(p,a2,len,j(.0017,.0030),.18+.92*t,shade(green,j(.82,1.15)))}}
 if(flower||fall||dry){const rows=Math.round(7+([13,20,29][L]-7)*d);for(let k=0;k<rows;k++){const t=.57+.40*k/(rows-1),p=at(t),a2=a+k*2.399,sz=j(.83,1.15)*(1-.28*(k/(rows-1)));for(let b=0;b<(L===2?3:2);b++){let kind=fall||dry?'dry':young&&t<.83?'bud':'bloom';tuft(p,a2+b*T/(L===2?3:2),kind,sz)}}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-liatris-punctata-var-mucronata",
  "scientific": "Liatris punctata var. mucronata",
  "common": "Gayfeather",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=LIPUM2",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Liatris%20punctata%20mucronata.html",
  "notes": "Original mesh: clustered unbranched ascending stems, narrow ascending alternate leaves, congested purple composite heads along upper stems, dry tawny seed tufts. Flower and leaf widths enlarged for landscape visibility, individual florets and seed hairs simplified. Corm-bearing clump with possible self-seeding on suitable sandy ground; no continuous stolon or rhizome mat implied. Seasonal leafy growth, late-season flowering and dry stems represented illustratively; no exact bloom dates inferred. No colony-fill overlay recommended; recruitment is separate from clump development. Existing regional palette eligibility retained, no new county-level BONAP verification.",
  "growthArchitecture": true,
  "architectureNote": "Increasing numbers of stems from one underground corm crown, more cauline leaves and more inflorescence head rows as development advances. No uniform-scale substitute or underground mesh. Colony recruitment is not simulated.",
  "growthProfile": {
    "scientific": "Liatris punctata var. mucronata",
    "habit": "Corm-bearing multi-stemmed upright to ascending perennial clump",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=LIPUM2"
      ],
      [
        "UT Austin vascular plants morphology",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Liatris%20punctata%20mucronata.html"
      ],
      [
        "UT Austin Hays County flora",
        "https://w3.biosci.utexas.edu/prc/HaysFlora/uts/liatris.html"
      ]
    ],
    "note": "Wildflower Center height 1–3 ft; UT local floral description 25–60 cm in flower. Retain existing 2 ft tall x 1.5 ft wide palette design; no independently verified spread range. Installation size and three-year growth assumptions are adjustable estimates, not measured rates."
  },
  "stageLabels": {
    "leafy": "Leafy clump",
    "young": "Opening upper heads",
    "mature": "Purple flowering spikes",
    "fall": "Seed heads",
    "dry": "Dormant dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 5568,
      "medium": 3168,
      "low": 2016
    },
    "young": {
      "high": 32712,
      "medium": 11322,
      "low": 5684
    },
    "mature": {
      "high": 49128,
      "medium": 14832,
      "low": 6580
    },
    "fall": {
      "high": 48280,
      "medium": 14312,
      "low": 6300
    },
    "dry": {
      "high": 45288,
      "medium": 12600,
      "low": 5292
    }
  },
  "tests": "75 base + 150 development cases passed with repository validator functions in connector evaluator; visual review pending."
};
