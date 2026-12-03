// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.45720000000000005,W=0.45720000000000005,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let n=3+Math.round(9*d),h=H*(.46+.54*d),w=W*(.45+.55*d);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.5,base=rad(a,w*.12*rnd(),.005),top=add(base,rad(a,w*(.23+.12*rnd()),h*(.60+.33*rnd()))),prev=base,m=4+Math.round(2*d);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.004*(1-.6*t),dry?tan:[.29,.39,.25]);prev=q;if(!dry)leaf(q,a+j*1.7,.18*(1-.45*t),.018*(1-.4*t),-.15,.45,green)}if(!dry){leaf(top,a+.9,.085,.012,.16,.12);leaf(top,a-.9,.085,.012,.16,.12)}if(bloom)for(let j=0;j<1+Math.round(2*d);j++){let az=a+j*2.399,o=add(top,rad(az,.025,.018));stem(top,o,.0016);for(let k=0;k<3;k++)leaf(o,az+k*T/3,.016,.009,.07,.12,[.30,.31,.83]);for(let k=0;k<6;k++){let tip=add(o,rad(k*T/6,.005,.007));stem(o,tip,.00055,[.43,.31,.76]);ball(tip,.0018,[.98,.77,.12])}}if(fruit)ball(top,.005,tan)}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-tradescantia-humilis",
  "scientific": "Tradescantia humilis",
  "common": "Texas Spiderwort",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TRHU",
  "morphology": "https://www.npsot.org/posts/native-plant/tradescantia-humilis/ ; https://www.texaswildbuds.com/tradescantia-humilis.html ; https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=222000419",
  "notes": "Spreading basal shoots rarely root at nodes; summer dormancy. No continuous mat assigned. Field descriptions may be shorter than NPSOT landscape range. Three blue-violet petals, six yellow anthers, narrow arching leaves. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Tradescantia humilis",
    "habit": "Low spreading perennial with tuberous roots and basal branching",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/tradescantia-humilis/"
      ],
      [
        "Texas Wildbuds",
        "https://www.texaswildbuds.com/tradescantia-humilis.html"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=222000419"
      ]
    ],
    "note": "Spreading basal shoots rarely root at nodes; summer dormancy. No continuous mat assigned. Field descriptions may be shorter than NPSOT landscape range. Three blue-violet petals, six yellow anthers, narrow arching leaves. Installation and calendar timing estimates; unknown dimensions null."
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
      "high": 4080,
      "medium": 3168,
      "low": 2256
    },
    "young": {
      "high": 19704,
      "medium": 15696,
      "low": 11688
    },
    "mature": {
      "high": 19704,
      "medium": 15696,
      "low": 11688
    },
    "fall": {
      "high": 4560,
      "medium": 3552,
      "low": 2544
    },
    "dry": {
      "high": 1488,
      "medium": 1248,
      "low": 1008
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
