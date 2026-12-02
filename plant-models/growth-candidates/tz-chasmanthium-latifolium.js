// Original MIT procedural mesh; Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 let state=seed>>>0;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const p=[],n=[],c=[],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/Math.hypot(...a));
 const tri=(a,b,d,col)=>{let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-12)return;v=unit(v);p.push(...a,...b,...d);n.push(...v,...v,...v);c.push(...col,...col,...col)};
 const quad=(a,b,d,e,col)=>{tri(a,b,d,col);tri(a,d,e,col)};
 const sides=detail==='high'?6:detail==='medium'?5:3,steps=detail==='high'?8:detail==='medium'?5:3;
 const tube=(a,b,r1,r2,col)=>{let axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let j=0;j<sides;j++){let ring=(k)=>add(mul(u,Math.cos(k*2*Math.PI/sides)),mul(v,Math.sin(k*2*Math.PI/sides)));let x=ring(j),y=ring(j+1);quad(add(a,mul(x,r1)),add(a,mul(y,r1)),add(b,mul(y,r2)),add(b,mul(x,r2)),col)}};
 const dry=stage==='dry',fall=stage==='fall',leafy=stage==='leafy',young=stage==='young';
 const leaf=(base,angle,len,width,col)=>{let dir=[Math.cos(angle),0,Math.sin(angle)],side=[-dir[2],0,dir[0]],prev;for(let j=0;j<=steps;j++){let t=j/steps,center=add(base,add(mul(dir,len*t*.83),[0,len*(.68*t-.75*t*t),0])),w=width*(.12+.88*Math.sin(Math.PI*Math.pow(t,.65)))*.5;if(j===steps)w=.0001;let row=[add(center,mul(side,-w)),add(center,[0,w*.22,0]),add(center,mul(side,w))];if(prev){for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],mul(col,.88))}}prev=row}};
 const spike=(top,angle,len,col)=>{let u=[Math.cos(angle),0,Math.sin(angle)],v=[-u[2],0,u[0]],count=detail==='high'?10:detail==='medium'?8:6;let bottom=add(top,[0,-len,0]);tube(top,bottom,.00055,.0003,col);for(let j=0;j<count;j++){let t=(j+.5)/count,center=add(top,[0,-len*t,0]),sign=j%2?1:-1,w=len*.27*Math.sin(Math.PI*t)**.6;let root=add(center,[0,-len*.07,0]),tip=add(center,add(mul(u,sign*w),[0,len*.11,0])),shoulder=add(center,add(mul(u,sign*w*.72),[0,-len*.04,0])),ridge=add(center,add(mul(u,sign*w*.45),mul(v,.0015)));let upper=add(center,[0,len*.12,0]);tri(root,shoulder,ridge,col);tri(shoulder,tip,ridge,col);tri(tip,upper,ridge,col);tri(upper,root,ridge,col);let back=sub(ridge,mul(v,.003));tri(root,back,shoulder,mul(col,.87));tri(shoulder,back,tip,col);tri(tip,back,upper,col);tri(upper,back,root,col)}};
 const count=Math.max(2,Math.round((detail==='high'?24:detail==='medium'?16:10)*(.25+.75*development)));
 for(let i=0;i<count;i++){let a=rand()*Math.PI*2,rad=.13*Math.sqrt(rand()),base=[Math.cos(a)*rad,0,Math.sin(a)*rad],h=(.64+rand()*.48)*(leafy?.78:young?.9:1),lean=.12+rand()*.15,dir=[Math.cos(a),0,Math.sin(a)],at=t=>add(base,add(mul(dir,lean*t*t),[0,h*t,0])),stem=dry?[.48,.39,.27]:fall?[.55,.49,.23]:[.35,.49,.24],lc=dry?[.48,.43,.34]:fall?[.71,.59,.22]:[.24+rand()*.08,.43+rand()*.12,.27];for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0025*(1-j/steps*.65),.0025*(1-(j+1)/steps*.65),stem);
 let leaves=Math.max(2,Math.round((dry?3:6)*(.5+.5*development)));for(let j=0;j<leaves;j++){let t=.12+j*.105;leaf(at(t),a+j*Math.PI+.4*(rand()-.5),(.19+rand()*.13)*(1-j*.045),(.019+rand()*.009)*(dry?.7:1),lc)}
 if(!leafy){let branches=Math.max(2,Math.round((detail==='low'?3:5)*(.5+.5*development)));for(let j=0;j<branches;j++){let t=.72+j*.055,origin=at(t),ang=a+j*2.4,dist=(.11+rand()*.08)*(1-j*.1),end=add(origin,[Math.cos(ang)*dist,.035-j*.006,Math.sin(ang)*dist]),mid=add(origin,[Math.cos(ang)*dist*.55,.055,Math.sin(ang)*dist*.55]);tube(origin,mid,.0011,.0008,stem);tube(mid,end,.0008,.0005,stem);let sc=dry?[.53,.41,.27]:fall?[.76,.65,.43]:young?[.44,.65,.31]:[.65,.72,.42];spike(end,ang+rand(),(.025+rand()*.018)*(young?.7:1),sc);if(j<2&&!dry){let tip=add(end,[Math.cos(ang+.8)*.045,-.025,Math.sin(ang+.8)*.045]);tube(end,tip,.0006,.0004,stem);spike(tip,ang+1,.029,sc)}}}
 }
 return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}
export const metadata = {
  "id": "tz-chasmanthium-latifolium",
  "scientific": "Chasmanthium latifolium",
  "common": "Inland Sea Oats",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHLA5",
  "morphology": "Broad alternate blades on upright clumped culms; arching branched panicles with pendent flattened spikelets; golden autumn foliage and brown winter remnants.",
  "notes": "Original procedural interpretation; floret counts, colors and retention illustrative; no imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 11520,
      "medium": 4640,
      "low": 1620
    },
    "young": {
      "high": 30432,
      "medium": 14848,
      "low": 4800
    },
    "mature": {
      "high": 30432,
      "medium": 14848,
      "low": 4800
    },
    "fall": {
      "high": 30432,
      "medium": 14848,
      "low": 4800
    },
    "dry": {
      "high": 20832,
      "medium": 10240,
      "low": 2880
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Emerging green heads",
    "mature": "Mature heads",
    "fall": "Golden foliage",
    "dry": "Dry stalks"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases upright culm number, alternate broad leaf sites and panicle branching. Flattened pendant spikelets and seasonal colors preserved; counts illustrative.",
  "growthProfile": {
    "scientific": "Chasmanthium latifolium",
    "habit": "Clumping perennial grass with broad alternate leaves and drooping flattened spikelets",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        3,
        6
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 3,
      "initialHeight": 0.65,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=CHLA5"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/inland-seaoats"
      ]
    ],
    "note": "Both sources give 2–4 ft height; Austin lists 3–6+ ft spread, so 6 ft is not a biological maximum. Design uses a 3-ft clump target; installation dimensions and timing are editable estimates. Reseeding, recruitment and competition not simulated."
  }
};
