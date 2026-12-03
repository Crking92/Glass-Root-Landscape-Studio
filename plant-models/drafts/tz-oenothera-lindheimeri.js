// MIT original procedural Lindheimer's beeblossom, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),P=[],N=[],C=[],T=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1)),rad=(a,k,y=0)=>[Math.cos(a)*k,y,Math.sin(a)*k],tone=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
 function tri(a,b,c,col){const n=cross(S(b,a),S(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...M(n,1/m));C.push(...col)}}
 function quad(a,b,c,e,col){tri(a,b,c,col);tri(a,c,e,col)}
 function tube(a,b,w,z,col,k=4){const v=U(S(b,a)),u=U(cross(v,Math.abs(v[1])>.92?[1,0,0]:[0,1,0])),s=cross(v,u),at=(p,r,i)=>A(p,A(M(u,r*Math.cos(i*T/k)),M(s,r*Math.sin(i*T/k))));for(let i=0;i<k;i++)quad(at(a,w,i),at(a,w,i+1),at(b,z,i+1),at(b,z,i),col)}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature'||young,green=fall?[.48,.42,.24]:[.27,.43,.20],stem=dry?[.47,.33,.23]:[.39,.42,.23],shoots=Math.round(3+([11,16,22][L]-3)*d),nodes=Math.round(4+([9,12,16][L]-4)*d),H=j(.8,1.04);
 function leaf(p,a,len,w,up,col){const mid=A(p,rad(a,len*.46,len*up*.48)),tip=A(p,rad(a,len,len*up)),v=rad(a+Math.PI/2,w),ridge=A(mid,[0,w*.20,0]),left=A(mid,v),right=S(mid,v);tri(p,left,ridge,col);tri(left,tip,ridge,col);tri(p,ridge,right,tone(col,.88));tri(ridge,tip,right,tone(col,.88));tri(p,ridge,left,col);tri(left,ridge,tip,col);tri(p,right,ridge,col);tri(ridge,right,tip,col)}
 function flower(p,a,kind){const k=j(.85,1.2),ax=U(rad(a,1,.15)),up=U(S([0,1,0],M(ax,ax[1]))),side=U(cross(up,ax)),end=A(p,M(ax,.013*k)),pink=[.86,.46,.54];
 tube(p,end,.0018*k,.0024*k,kind==='fruit'?[.48,.35,.22]:[.52,.34,.28],4);
 if(kind==='fruit'||kind==='bud'){const tip=A(end,M(ax,.010*k));tube(end,A(end,M(ax,.004*k)),.0023*k,.0032*k,kind==='bud'?pink:[.47,.35,.21],4);tube(A(end,M(ax,.004*k)),tip,.0032*k,.0007*k,kind==='bud'?pink:[.47,.35,.21],4);return;}
 const col=kind==='pink'?[.96,.76,.83]:[.99,.97,.93];
 for(let b=0;b<4;b++){const ang=(-1.02+b*.68),v=U(A(M(up,Math.cos(ang)),M(side,Math.sin(ang)))),w=U(cross(ax,v)),root=A(end,M(v,.001*k)),mid=A(root,A(M(v,.008*k),M(ax,.002*k))),tip=A(root,A(M(v,.016*k),M(ax,-.002*k))),l=A(mid,M(w,.005*k)),rr=S(mid,M(w,.005*k));quad(root,l,tip,rr,col);quad(root,rr,tip,l,tone(col,.96));}
 for(let b=0;b<(L===0?4:8);b++){const s=(b-(L===0?1.5:3.5))/(L===0?2:4),tip=A(end,A(M(ax,j(.013,.019)*k),A(M(up,-.006*k),M(side,s*.007*k))));tube(end,tip,.00032*k,.00020*k,[.94,.91,.76],3);tube(tip,A(tip,M(ax,.0025*k)),.0008*k,.0007*k,[.68,.44,.18],3);}
 const sty=A(end,A(M(ax,.023*k),M(up,-.009*k)));tube(end,sty,.00042*k,.00023*k,[.92,.92,.78],3);
 }
 if(!dry){const basal=Math.round(8+([24,36,48][L]-8)*d);for(let i=0;i<basal;i++){const a=i*2.39996+j(-.25,.25),p=rad(a,j(.012,.10),j(.004,.06));leaf(p,a,j(.07,.14),j(.008,.014),j(.30,.85),tone(green,j(.8,1.15)));}}
 for(let i=0;i<shoots;i++){const a=i*2.39996+j(-.28,.28),base=rad(a,j(.015,.075)),h=H*j(.58,1.17),reach=j(.19,.48),at=t=>A(base,rad(a+.20*Math.sin(t*3.2),reach*t*t,h*t*(1-.12*t*t)));let prev=base;
 for(let z=1;z<=10;z++){const p=at(z/10);tube(prev,p,.0027*(1-.76*(z-1)/10),.0027*(1-.76*z/10),stem,L===2?6:4);prev=p}
 if(!dry){for(let n=0;n<nodes;n++){const t=.04+.65*n/(nodes-1);if(fall&&r()<.48)continue;leaf(at(t),a+n*2.399,j(.055,.115)*(1-.68*t),j(.005,.010)*(1-.5*t),.16+j(.1,.4),tone(green,j(.81,1.15)));}}
 if(bloom||fall||dry){const branches=Math.round(1+([2,3,4][L]-1)*d);for(let b=-1;b<branches;b++){const t=b<0?.60:.38+.24*b/Math.max(1,branches-1),root=at(t),a2=a+(b%2?1:-1)*j(.55,1.4),end=b<0?at(1):A(root,rad(a2,j(.10,.23),h*j(.20,.43)));if(b>=0)tube(root,end,.0016,.00055,stem,4);
 const rows=Math.round(4+([7,9,12][L]-4)*d);
 for(let k=0;k<rows;k++){const u=.18+.80*k/(rows-1),p=b<0?at(t+(1-t)*u):A(root,M(S(end,root),u)),ang=a2+k*2.399,kind=fall||dry?'fruit':k>=rows-2?'bud':k>=rows-5?(young&&k%2===0?'bud':k%2?'white':'pink'):'fruit';flower(p,ang,kind);}
 }}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-oenothera-lindheimeri",
  "scientific": "Oenothera lindheimeri",
  "common": "Pink Gaura",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=OELI2",
  "morphology": "https://hort.extension.wisc.edu/articles/gaura-gaura-lindheimeri/",
  "notes": "Straight species, not cultivar: basal narrow lanceolate foliage, airy arching wiry branched stems, four upward-facing white petals fading pink, exserted stamens, pink buds and retained dry fruit. Flower widths exaggerated slightly for landscape readability; low LOD simplifies eight stamens to four. Taprooted perennial clump; self-seeds in suitable conditions; division is a propagation option rather than natural creeping spread. No continuous colony overlay recommended. Winter dieback modeled illustratively; foliage may persist in mild climates. BONAP exact species map linked in growth notes; county colors not independently verified.",
  "growthArchitecture": true,
  "architectureNote": "Adds basal leaf count, flowering shoots, branch count and raceme positions as development increases. No uniform-scale substitute, no recruitment or creeping overlay, no saved quantity change.",
  "growthProfile": {
    "scientific": "Oenothera lindheimeri",
    "habit": "Taprooted herbaceous perennial with basal leafy clump and airy branched flowering stems",
    "reference": {
      "height": [
        3,
        5
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 4,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=OELI2"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/oenothera-lindheimeri/"
      ],
      [
        "University of Wisconsin Extension",
        "https://hort.extension.wisc.edu/articles/gaura-gaura-lindheimeri/"
      ]
    ],
    "note": "NC State lists 3–5 ft height and 1–2 ft width; Wildflower Center up to 5 ft tall. Existing 3.5 x 4 ft palette envelope retained as a wider ornamental design footprint, not a verified biological spread. Installation sizes and 2/3-year timing are editable estimates. BONAP distribution map https://bonap.net/TDC/Image/Map?taxonType=Species&taxonId=15760&locationType=County&mapType=Normal located; Hays County color not verified."
  },
  "stageLabels": {
    "leafy": "Leafy clump",
    "young": "Opening pink buds",
    "mature": "White and blush flowers",
    "fall": "Fruit and fading foliage",
    "dry": "Dry dormant stems"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 5840,
      "medium": 3104,
      "low": 1864
    },
    "young": {
      "high": 60664,
      "medium": 23840,
      "low": 9366
    },
    "mature": {
      "high": 71884,
      "medium": 36896,
      "low": 12930
    },
    "fall": {
      "high": 36864,
      "medium": 16648,
      "low": 7240
    },
    "dry": {
      "high": 35024,
      "medium": 15488,
      "low": 6600
    }
  },
  "tests": "75 base + 150 development cases passed with repository validator functions in connector evaluator; visual review pending."
};
