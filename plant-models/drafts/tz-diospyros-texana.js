// Original procedural geometry, MIT. No imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high'){
 let s=seed>>>0; const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const P=[],N=[],C=[], add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const tri=(a,b,c,col)=>{let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}};
 const q=detail==='high'?3:detail==='medium'?2:1, sides=4+q*2, scale=stage==='young'?.65:1;
 function tube(a,b,ra,rb,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<sides;i++){let ring=(p,rad,j)=>add(p,mul(add(mul(u,Math.cos(j*2*Math.PI/sides)),mul(v,Math.sin(j*2*Math.PI/sides))),rad));let x=ring(a,ra,i),y=ring(a,ra,i+1),z=ring(b,rb,i+1),w=ring(b,rb,i);let tint=col.map(k=>Math.min(1,k*(.88+.18*r())));tri(x,y,z,tint);tri(x,z,w,tint)}}
 function leaf(p,ang){let d=unit([Math.cos(ang),.25+r()*.6,Math.sin(ang)]),u=unit(cross(d,[0,1,0])),len=.025+r()*.023,w=len*.29;let tip=add(p,mul(d,len)),mid=add(p,mul(d,len*.58)),ridge=add(mid,[0,.003,0]);let l=add(mid,mul(u,w)),rr=add(mid,mul(u,-w)),a=add(add(p,mul(d,len*.84)),mul(u,w*.72)),b=add(add(p,mul(d,len*.84)),mul(u,-w*.72));let col=stage==='fall'?[.48,.48,.19]:[.13+r()*.08,.29+r()*.12,.12];tri(p,l,ridge,col);tri(l,a,ridge,col);tri(a,tip,ridge,col);tri(p,ridge,rr,col);tri(rr,ridge,b,col);tri(b,ridge,tip,col)}
 function fruit(p,flower){let rad=flower?.005:.012;let col=flower?[.91,.89,.72]:[.12,.075,.14];let bottom=add(p,[0,-rad,0]),top=add(p,[0,rad,0]);for(let i=0;i<6;i++){let a=i*Math.PI/3,b=(i+1)*Math.PI/3;let x=add(p,[rad*Math.cos(a),0,rad*Math.sin(a)]),y=add(p,[rad*Math.cos(b),0,rad*Math.sin(b)]);tri(bottom,y,x,col);tri(top,x,y,col)}}
 const bark=[.69,.67,.63];let trunks=2+Math.floor(r()*2);
 for(let t=0;t<trunks;t++){let ang=t*6.283/trunks+r()*.5,base=[.16*Math.cos(ang),0,.16*Math.sin(ang)],knee=[.28*Math.cos(ang+.6),.55,.28*Math.sin(ang+.6)],fork=[.48*Math.cos(ang-.35),1.2+r()*.35,.48*Math.sin(ang-.35)],top=[.76*Math.cos(ang+.3),2.7+r()*.55,.76*Math.sin(ang+.3)];tube(base,knee,.19-t*.025,.13,bark);tube(knee,fork,.13,.09,[.77,.75,.70]);tube(fork,top,.09,.028,[.76,.73,.69]);
 for(let j=0;j<9;j++){let h=.04+j*.105,origin=add(fork,mul(sub(top,fork),h)),a=ang+j*2.4,reach=.65+r()*.48,end=add(origin,[Math.cos(a)*reach,.25+r()*.55,Math.sin(a)*reach]);tube(origin,end,.025*(1-h)+.006,.006,bark);
 for(let k=0;k<7;k++){let root=add(origin,mul(sub(end,origin),.20+k*.125)),b=a+k*2.4,tip=add(root,[.35*Math.cos(b),.22+r()*.18,.35*Math.sin(b)]);tube(root,tip,.005,.0018,[.55,.51,.43]);if(stage==='dry')continue;
 for(let m=0;m<[0,16,25,36][q];m++){let f=r(),theta=m*2.399,center=add(add(root,mul(sub(tip,root),f)),[.11*Math.cos(theta)*r(),.14*(r()-.5),.11*Math.sin(theta)*r()]);leaf(center,theta);if((stage==='young'||stage==='mature')&&m%9===0)fruit(center,stage==='young');}
 }}}
 return {positions:new Float32Array(P.map(v=>v*scale)),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-diospyros-texana",
  "scientific": "Diospyros texana",
  "common": "Texas Persimmon",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DITE3",
  "morphology": "Small multistem tree, pale smooth bark, small broad-tipped entire leaves, pale flowers and dark female fruit.",
  "notes": "Original artistic approximation: stout sinuous pale trunks, branch arrangement, bark tones, leaf density and seasonal display. Young stage illustrates flowering; mature illustrates female fruiting, not simultaneous sexes or exact calendar timing. Flowers and fruit simplified at mesh scale. Owner re-review: denser small-leaf canopy with increased scaffolds and secondary shoots and greater interior foliage coverage, retaining pale sinuous trunks and female fruit. Visual review pending; legacy mature model is not growth-migrated.",
  "triangleCounts": {
    "leafy": {
      "high": 30216,
      "medium": 21300,
      "low": 13896
    },
    "young": {
      "high": 36264,
      "medium": 25836,
      "low": 16920
    },
    "mature": {
      "high": 36264,
      "medium": 25836,
      "low": 16920
    },
    "fall": {
      "high": 30216,
      "medium": 21300,
      "low": 13896
    },
    "dry": {
      "high": 3000,
      "medium": 2400,
      "low": 1800
    }
  },
  "tests": "75 actual repository mesh validation cases passed, zero warnings/errors; developmental migration still outstanding.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young / flowering",
    "mature": "Mature / fruiting",
    "fall": "Fall",
    "dry": "Bare branches"
  },
  "framing": "bounds",
  "ready": true
};
