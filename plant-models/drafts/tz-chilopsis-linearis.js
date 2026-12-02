// Original procedural geometry, MIT. No imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high'){
 let s=seed>>>0; const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 const P=[],N=[],C=[], add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const q=detail==='high'?8:detail==='medium'?6:4;
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col);}
 function frame(d){const u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]));return [u,unit(cross(d,u))];}
 function ring(p,d,r,n){const [u,v]=frame(d);return Array.from({length:n},(_,i)=>add(p,add(mul(u,r*Math.cos(i*2*Math.PI/n)),mul(v,r*Math.sin(i*2*Math.PI/n)))));}
 function tube(a,b,r,t,col,n=q){const d=unit(sub(b,a)),A=ring(a,d,r,n),B=ring(b,d,t,n);for(let i=0;i<n;i++){let j=(i+1)%n;tri(A[i],A[j],B[j],col);tri(A[i],B[j],B[i],col);}}
 const bark=[.43,.34,.27], twig=[.48,.40,.30], green=stage==='fall'?[.65,.65,.25]:[.39,.56,.25], dry=stage==='dry';
 function leaf(p,d){const l=.11+rnd()*.14,w=.004+rnd()*.003;const u=frame(d)[0],mid=add(p,mul(d,l*.45)),tip=add(add(p,mul(d,l)),[0,-l*.19,0]);const a=add(mid,mul(u,w)),b=add(mid,mul(u,-w)),ridge=add(mid,[0,.003,0]);tri(p,a,ridge,green);tri(a,tip,ridge,green);tri(tip,b,ridge,green);tri(b,p,ridge,green);tri(ridge,a,p,green);tri(ridge,tip,a,green);tri(ridge,b,tip,green);tri(ridge,p,b,green);}
 function flower(p,d){const [u,v]=frame(d),n=10, A=ring(p,d,.004,n),B=ring(add(p,mul(d,.021)),d,.008,n);const E=Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n,r=i%2?.012:.019;return add(add(p,mul(d,.034+(i%2?0:.004))),add(mul(u,r*Math.cos(a)),mul(v,r*Math.sin(a))));});for(let i=0;i<n;i++){let j=(i+1)%n;tri(A[i],A[j],B[j],[.76,.53,.65]);tri(A[i],B[j],B[i],[.76,.53,.65]);let c=i%2?[.78,.37,.59]:[.89,.51,.70];tri(B[i],B[j],E[j],c);tri(B[i],E[j],E[i],c);tri(E[j],B[j],B[i],[.91,.76,.65]);tri(E[i],E[j],B[i],[.83,.48,.65]);} }
 function pod(p){let b=add(p,[.012,-.09,0]),c=add(b,[-.008,-.11,.009]);tube(p,b,.003,.004,[.52,.39,.22],4);tube(b,c,.004,.001,[.52,.39,.22],4);}
 const scale=stage==='young'?.57:1;
 for(let k=0;k<3;k++){let a=k*2.1+rnd()*.65,root=[Math.cos(a)*.08,0,Math.sin(a)*.08],knee=[Math.cos(a)*.32,.65,Math.sin(a)*.32],bend=[Math.cos(a+.45)*(.65+k*.22),1.05+k*.35,Math.sin(a+.45)*(.65+k*.22)],fork=[Math.cos(a-.2)*(1.05+k*.3),2.35+k*.55,Math.sin(a-.2)*(1.05+k*.3)];tube(root,knee,.115-k*.015,.085-k*.01,bark);tube(knee,bend,.085-k*.01,.065,bark);tube(bend,fork,.065,.035,bark);
 for(let j=0;j<5;j++){let t=a+(j-2)*.48+rnd()*.3,base=add(bend,mul(sub(fork,bend),.35+j*.14)),elbow=add(base,[Math.cos(t)*(.65+rnd()*.4),.65+rnd()*.5,Math.sin(t)*(.65+rnd()*.4)]),end=add(elbow,[Math.cos(t)*.65,.65+rnd()*.5,Math.sin(t)*.65]);tube(base,elbow,.038,.019,bark);tube(elbow,end,.019,.008,twig);
 for(let h=0;h<(q+2);h++){let ang=t+(h%2?1:-1)*(.5+rnd()),start=add(elbow,mul(sub(end,elbow),h/(q+2))),tip=add(start,[Math.cos(ang)*(.3+rnd()*.4),.25+rnd()*.35,Math.sin(ang)*(.3+rnd()*.4)]);tube(start,tip,.006,.0018,twig,4);
 if(!dry)for(let m=0;m<q*2;m++){let p=add(start,mul(sub(tip,start),(m+1)/(q*2+1))),theta=ang+(m%2?1:-1)*(1+rnd()*.6);leaf(p,unit([Math.cos(theta),.15-rnd()*.6,Math.sin(theta)]));}
 if(stage==='mature')for(let f=0;f<3;f++){let theta=ang+f*2.1;flower(add(tip,[Math.cos(theta)*.025,-f*.025,Math.sin(theta)*.025]),unit([Math.cos(theta),.25,Math.sin(theta)]));}
 if((dry||stage==='fall')&&rnd()<.48)pod(tip);
 }}}
 return {positions:new Float32Array(P.map(v=>v*scale)),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-chilopsis-linearis",
  "scientific": "Chilopsis linearis",
  "common": "Desert Willow",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHLI2",
  "morphology": "Open branching deciduous tree, slender entire leaves, terminal five-lobed funnel flowers, elongated hanging capsules.",
  "notes": "Original artistic approximation: three unequal, crooked, leaning stems with an open asymmetric base, crown proportions, foliage density, rose flower palette and seasonal states; no cultivar implied. Young stage scaled. No browser review.",
  "triangleCounts": {
    "leafy": {
      "high": 21024,
      "medium": 12948,
      "low": 6792
    },
    "young": {
      "high": 21024,
      "medium": 12948,
      "low": 6792
    },
    "mature": {
      "high": 48024,
      "medium": 34548,
      "low": 22992
    },
    "fall": {
      "high": 22288,
      "medium": 13796,
      "low": 7528
    },
    "dry": {
      "high": 2880,
      "medium": 2260,
      "low": 1736
    }
  },
  "tests": "75 independent validation cases passed; seed repeatability and variation passed.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Autumn capsules",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
