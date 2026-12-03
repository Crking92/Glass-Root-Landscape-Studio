// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.3716000000000002,W=0.762,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),n=2+Math.round(7*d);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,W*.33*Math.sqrt(i/n)*(.3+.7*d),.008),top=add(base,rad(a,W*.035,h*(.75+.25*rnd()))),prev=base,m=6+Math.round(8*d);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.003*(1-.6*t));prev=q;if(!dry&&t<.83)leaf(q,a+j*2.399,.13*(1-.6*t),.013*(1-.55*t),.25,.08,green,true)}if(bloom||fruit){let b=4+Math.round(5*d);for(let j=0;j<b;j++){let t=j/b,az=a+j*2.399,o=mix(base,top,.64+.34*t),end=add(o,rad(az,W*.24*(1-t),h*.06)),p=o;for(let k=1;k<=3+L;k++){let u=k/(3+L),q=add(mix(o,end,u),[0,h*.03*Math.sin(Math.PI*u),0]);stem(p,q,.0011);p=q;for(let x=0;x<3;x++)ball(add(q,rad(x*2.399,.008,.004)),.006,fruit?tan:gold)}}ball(top,.012,fruit?tan:gold)}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-solidago-altissima",
  "scientific": "Solidago altissima",
  "common": "Tall Goldenrod",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SOAL6",
  "morphology": "https://plants.ces.ncsu.edu/plants/solidago-altissima/common-name/tall-goldenrod/",
  "notes": "Rhizomes produce upright colonies; candidate bounded upright fill estimate 0/.2/.55/.8/1/1, not observed; not suitable for unrestricted small beds. Dense conical panicles, narrow alternate leaves. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Solidago altissima",
    "habit": "Rhizomatous upright perennial forming shoot colonies",
    "reference": {
      "height": [
        2,
        6
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/solidago-altissima/common-name/tall-goldenrod/"
      ]
    ],
    "note": "Rhizomes produce upright colonies; candidate bounded upright fill estimate 0/.2/.55/.8/1/1, not observed; not suitable for unrestricted small beds. Dense conical panicles, narrow alternate leaves. Installation and calendar timing are estimates; unknown dimensions null."
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seed",
    "dry": "Dry"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 4932,
      "medium": 3888,
      "low": 2844
    },
    "young": {
      "high": 70416,
      "medium": 47916,
      "low": 29628
    },
    "mature": {
      "high": 70416,
      "medium": 47916,
      "low": 29628
    },
    "fall": {
      "high": 70416,
      "medium": 47916,
      "low": 29628
    },
    "dry": {
      "high": 67248,
      "medium": 45540,
      "low": 28044
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "profilePassed": true,
    "errors": [],
    "method": "Repository validator functions evaluated in connector; CLI and browser not run."
  }
};
