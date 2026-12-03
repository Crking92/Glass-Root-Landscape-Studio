// MIT original procedural golden prairie clover. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),P=[],N=[],C=[],T=Math.PI*2;
 let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1)),rad=(a,k,y=0)=>[Math.cos(a)*k,y,Math.sin(a)*k],tone=(c,k)=>c.map(x=>Math.min(1,Math.max(0,x*k)));
 function tri(a,b,c,col){const n=X(S(b,a),S(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...M(n,1/m));C.push(...col)}}
 function quad(a,b,c,e,col){tri(a,b,c,col);tri(a,c,e,col)}
 function tube(a,b,w,z,col,k=4){const n=U(S(b,a)),u=U(X(n,Math.abs(n[1])>.9?[1,0,0]:[0,1,0])),v=X(n,u),at=(o,h,i)=>A(o,A(M(u,h*Math.cos(i*T/k)),M(v,h*Math.sin(i*T/k))));for(let i=0;i<k;i++)quad(at(a,w,i),at(a,w,i+1),at(b,z,i+1),at(b,z,i),col)}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature'||young,stem=dry?[.48,.39,.26]:[.45,.52,.32],leaf=fall?[.53,.53,.32]:[.34,.51,.29],silk=fall||dry?[.67,.55,.38]:[.68,.71,.53],gold=young?[.87,.70,.24]:[.98,.78,.12];
 function leaflet(o,a,len,width,col){const u=[Math.cos(a),.23,Math.sin(a)],v=rad(a+Math.PI/2,1),m=A(o,M(u,len*.6)),tip=A(o,M(u,len)),left=A(m,M(v,width)),right=S(m,M(v,width)),ridge=A(m,[0,width*.3,0]);tri(o,left,ridge,col);tri(left,tip,ridge,col);tri(tip,right,ridge,col);tri(right,o,ridge,col);tri(o,right,left,col);tri(left,right,tip,col)}
 function foliage(o,a,len){const u=[Math.cos(a),.32,Math.sin(a)],tip=A(o,M(u,len));tube(o,tip,.00065,.00028,stem,3);const pairs=L===2&&r()<.45?3:2;for(let k=0;k<pairs;k++){const t=.3+.53*k/pairs,p=A(o,M(u,len*t));for(const sign of [-1,1])leaflet(p,a+sign*.94,len*(.36-.035*k),len*.095,tone(leaf,j(.86,1.15)))}leaflet(tip,a,len*.32,len*.09,leaf)}
 function spike(o,a,scale){const h=j(.022,.055)*scale,w=j(.006,.010)*scale,axis=U([.12*Math.cos(a),1,.12*Math.sin(a)]),at=t=>A(o,M(axis,h*t));const rows=[5,8,12][L],around=[5,7,9][L];
 tube(o,at(1),w*.42,.0005,silk,5);
 for(let k=0;k<rows;k++){const t=(k+.4)/rows,rr=w*(.55+.45*Math.sin(Math.PI*t))*(1-.48*t);for(let q=0;q<around;q++){const phi=q*T/around+k*1.8,base=A(at(t),rad(phi,rr)),tip=A(base,rad(phi,.0032*scale,.0035*scale));tube(base,tip,.0011*scale,.00035*scale,silk,3);
 if(bloom&&(!young||t<.5)){const p=A(tip,rad(phi,.0016*scale,.0015*scale)),u=rad(phi+Math.PI/2,.0025*scale),top=A(p,rad(phi,.0007*scale,.004*scale)),lo=A(p,rad(phi,.0025*scale,-.001*scale));tri(S(p,u),A(p,u),top,tone(gold,j(.90,1.03)));tri(A(p,u),S(p,u),top,gold);tri(p,lo,A(p,M(u,.65)),gold);tri(p,S(p,M(u,.65)),lo,gold);if(L>0)tube(p,A(p,rad(phi,.0032*scale,.001*scale)),.00035*scale,.0002*scale,[.99,.85,.25],3)}
 else if(fall||dry){tube(tip,A(tip,rad(phi,.001*scale,.003*scale)),.0012*scale,.0008*scale,[.49,.36,.21],3)}
 }}
 }
 const count=Math.round(2+([5,7,10][L]-2)*d),nodes=Math.round(4+([8,10,13][L]-4)*d),size=j(.87,1.13)*(young?.74:1);
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.3,.3),h=j(.26,.49)*size,reach=j(.045,.16)*size,base=rad(a,j(.006,.028)),at=t=>A(base,rad(a+.14*Math.sin(t*4),reach*t*t,h*t));let prev=base;
 for(let k=1;k<=nodes;k++){const t=k/nodes,p=at(t);tube(prev,p,.0028*(1-.74*(k-1)/nodes),.0028*(1-.74*t),stem,L+4);prev=p;if(!dry&&(!fall||k%3===0))foliage(p,a+k*2.39996,j(.022,.042)*(1-.55*t)*size);
 if(k>=Math.ceil(nodes*.55)&&k%3===0&&d>.25){const phi=a+k*2.4,end=A(p,rad(phi,j(.045,.075)*size,j(.065,.10)*size));tube(p,end,.0015,.0007,stem);if(!dry&&!fall){foliage(A(p,M(S(end,p),.35)),phi+.8,.021*size);foliage(A(p,M(S(end,p),.7)),phi-1,.019*size)}if(stage!=='leafy')spike(end,phi,.8*size)}
 }
 if(stage!=='leafy')spike(at(1),a,size);
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-dalea-aurea",
  "scientific": "Dalea aurea",
  "common": "Golden Dalea",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DAAU",
  "morphology": "https://openprairie.sdstate.edu/nativeplant/91/",
  "notes": "Original procedural interpretation of erect, occasionally branched stems from woody caudex, alternate odd-pinnate leaves of five to seven leaflets, terminal silky conelike to cylindrical yellow flower spikes and brown fruiting heads. Silky calyx texture approximated with pale projections rather than microscopic hairs; flowers and leaflets slightly enlarged at low detail. Taprooted perennial; seed recruitment, not stoloniferous or rhizomatous mat. No continuous colony overlay. Sources: https://openprairie.sdstate.edu/nativeplant/91/ and https://www.npsot.org/posts/native-plant/dalea-aurea/. Illustrative winter stalks, not calendar prediction.",
  "growthArchitecture": true,
  "architectureNote": "Adds stems from central crown, leaf nodes, upper laterals and flower spikes with development. No automatic seed recruitment.",
  "growthProfile": {
    "scientific": "Dalea aurea",
    "habit": "Erect perennial herb from woody caudex above taproot",
    "reference": {
      "height": [
        0.6561679790026247,
        2.4606299212598426
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "South Dakota State University native plant research",
        "https://openprairie.sdstate.edu/nativeplant/91/"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/dalea-aurea/"
      ]
    ],
    "note": "SDSU describes 20–75 cm height, equivalent to about 0.66–2.46 ft. Spread not independently verified. Existing 1.5 x 1.5 ft design retained. Installation stock and timing estimated. BONAP exact map linked by NPSOT (taxon 10926); county colors not independently checked; existing regional eligibility unchanged."
  },
  "stageLabels": {
    "leafy": "Silky green foliage",
    "young": "Opening yellow spikes",
    "mature": "Golden flowering spikes",
    "fall": "Brown seed heads",
    "dry": "Dormant stems and retained heads"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 8860,
      "medium": 4340,
      "low": 2160
    },
    "young": {
      "high": 44704,
      "medium": 17486,
      "low": 4360
    },
    "mature": {
      "high": 60724,
      "medium": 23366,
      "low": 4760
    },
    "fall": {
      "high": 42592,
      "medium": 15890,
      "low": 3820
    },
    "dry": {
      "high": 40900,
      "medium": 15134,
      "low": 3460
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators in connector evaluator; visual and browser review pending."
};
