// MIT — original procedural Texas redbud, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 let s=seed>>>0;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296},p=[],n=[],c=[];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const tri=(a,b,d,col)=>{let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-12)return;v=unit(v);for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}};
 const sides=detail==='high'?8:detail==='medium'?6:4;
 function tube(a,b,r,t,col){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);for(let i=0;i<sides;i++){const ring=(o,k,j)=>add(o,mul(add(mul(u,Math.cos(j*6.2831853/sides)),mul(v,Math.sin(j*6.2831853/sides))),k));const A=ring(a,r,i),B=ring(a,r,i+1),C=ring(b,t,i+1),D=ring(b,t,i);tri(A,B,C,col);tri(A,C,D,col)}}
 const bark=[.34,.25,.24],L=detail==='high'?12:detail==='medium'?8:6;
 function leaf(o,angle,size,col){const u=[Math.cos(angle),.22,Math.sin(angle)],v=[-Math.sin(angle),.12,Math.cos(angle)],center=add(o,mul(u,size*.42));let pts=[];for(let i=0;i<L;i++){let t=i*2*Math.PI/L;let x=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/32;let y=16*Math.sin(t)**3/32;pts.push(add(o,add(mul(u,size*(.46-x)),add(mul(v,size*y),[0,size*.035*Math.sin(t*3),0]))))}for(let i=0;i<L;i++)tri(center,pts[i],pts[(i+1)%L],col)}
 function flower(o,a){const u=[Math.cos(a),0,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],tip=add(o,[0,.013,0]);tube(o,tip,.0015,.001,[.45,.22,.27]);for(let k=0;k<5;k++){const t=k*2*Math.PI/5,dir=add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),q=add(tip,mul(dir,k===0?.009:.006)),side=mul(cross([0,1,0],dir),.0035);tri(tip,add(q,side),add(q,[0,.004,0]),[.77,.22,.49]);tri(tip,add(q,[0,.004,0]),sub(q,side),[.89,.36,.61])}}
 function pod(o,a){const u=[Math.cos(a),0,Math.sin(a)],mid=add(o,[.008,-.045,0]),end=add(o,[.015,-.09,0]),l=add(mid,mul(u,.006)),r=sub(mid,mul(u,.006));tri(o,l,end,[.47,.19,.16]);tri(o,end,r,[.55,.24,.19])}
 const count=Math.max(2,Math.round((detail==='high'?14:detail==='medium'?9:5)*(.35+.65*development))),twigs=Math.max(2,Math.round((detail==='high'?7:detail==='medium'?5:3)*(.45+.55*development))),leaves=Math.max(3,Math.round((detail==='high'?11:detail==='medium'?8:5)*(.55+.45*development)));
 const trunks=Math.max(1,Math.round(1+2*development)),scale=.88+rnd()*.22,woodAge=.32+.68*development;
 for(let j=0;j<trunks;j++){let a=j*2.094+rnd()*.5,base=[Math.cos(a)*.045,0,Math.sin(a)*.045],fork=[Math.cos(a)*(.58+j*.12),(.85+j*.23)*scale,Math.sin(a)*(.58+j*.12)],top=[Math.cos(a)*.95,3.45*scale,Math.sin(a)*.95];let knee=add(base,[Math.cos(a+.35)*.19,.35*scale,Math.sin(a+.35)*.19]);tube(base,knee,(.16-j*.02)*woodAge,.115*woodAge,bark);tube(knee,fork,.115*woodAge,.085*woodAge,bark);tube(fork,top,.085*woodAge,.035*woodAge,bark);
 for(let k=0;k<count;k++){let f=.12+.83*k/count,root=add(fork,mul(sub(top,fork),f)),ang=a+(k*2.399),rad=(1.25+1.05*Math.sin(f*Math.PI))*(.85+.3*rnd()),end=add(root,[Math.cos(ang)*rad,(.65+rnd()*.65)*scale,Math.sin(ang)*rad]),bend=add(root,mul(sub(end,root),.55));bend[1]-=.14;tube(root,bend,.035*(1-f*.5)*woodAge,.018*woodAge,bark);tube(bend,end,.018*woodAge,.005*woodAge,bark);
 for(let t=0;t<twigs;t++){let q=(t+1)/(twigs+1),start=add(bend,mul(sub(end,bend),q)),az=ang+(t%2?1:-1)*(.55+rnd()*.65),tip=add(start,[Math.cos(az)*(.35+rnd()*.35),.22+rnd()*.35,Math.sin(az)*(.35+rnd()*.35)]);tube(start,tip,.006,.0018,bark);
 for(let h=0;h<leaves;h++){let pos=add(start,mul(sub(tip,start),(h+1)/(leaves+1))),la=az+(h%2?1:-1)*1.25;let z=rnd();if(stage==='young'){for(let m=0;m<3;m++)flower(add(pos,[Math.cos(m*2.1)*.009,0,Math.sin(m*2.1)*.009]),la+m);if(z<.12)leaf(pos,la,.049,[.42,.55,.19]);}else if(stage!=='dry'){let col=stage==='fall'?[.67+z*.2,.37+z*.24,.10]:[.15+z*.09,.35+z*.17,.12+z*.06];if(stage!=='fall'||z>.22)leaf(pos,la,.077+rnd()*.049,col);}if((stage==='fall'||stage==='dry')&&z<.18)pod(pos,la);}
 }
 if(stage==='young')for(let h=0;h<9;h++){let o=add(root,mul(sub(bend,root),(h+1)/10));for(let m=0;m<3;m++)flower(add(o,[Math.cos(m*2.1)*.012,.008,Math.sin(m*2.1)*.012]),ang+m);}
 }
 }
 return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-cercis-canadensis-var-texensis",
  "scientific": "Cercis canadensis var. texensis",
  "common": "Texas Redbud",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CECAT",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=772",
  "notes": "Original low-forking vase-shaped multi-trunk spreading small tree, enlarged rounded cordate leaves with slightly undulating margins, rose-purple clustered flowers on bare branches before foliage, flattened reddish pods and deciduous winter habit. Branch architecture, simplified pea flowers, colors and seasonal retention are artistic approximations; no imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 45000,
      "medium": 11016,
      "low": 2022
    },
    "young": {
      "high": 292368,
      "medium": 90454,
      "low": 20238
    },
    "mature": {
      "high": 45000,
      "medium": 11016,
      "low": 2022
    },
    "fall": {
      "high": 37594,
      "medium": 9580,
      "low": 1856
    },
    "dry": {
      "high": 7316,
      "medium": 2712,
      "low": 740
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Spring bloom",
    "mature": "Mature foliage",
    "fall": "Autumn foliage and pods",
    "dry": "Bare branches and persistent pods"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Basal trunk count, trunk and scaffold radii, branches, twigs and leaf nodes increase independently of spring bloom, foliage and dormancy. Counts and timing illustrative.",
  "growthProfile": {
    "scientific": "Cercis canadensis var. texensis",
    "habit": "Deciduous large shrub or small tree with rounded to vase-shaped crown",
    "reference": {
      "height": [
        10,
        20
      ],
      "spread": [
        10,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 18,
      "spread": 15,
      "initialHeight": 5,
      "initialSpread": 2.5,
      "heightYears": 15,
      "spreadYears": 18
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=cecat"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/redbud-texas"
      ]
    ],
    "note": "Wildflower Center gives 10–20 ft height; Austin guide lists 15–20 ft height and 10–15 ft spread. Targets, installation sizes and durations are editable design estimates, not measured growth curves."
  }
};
