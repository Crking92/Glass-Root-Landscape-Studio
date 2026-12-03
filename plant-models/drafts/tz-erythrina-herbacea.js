// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.3716000000000002,W=1.3716000000000002,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),w=W*(.45+.55*d),n=3+Math.round(7*d),bark=[.35,.29,.20],red=[.91,.045,.055];function trifoliate(o,a,len){let p=add(o,rad(a,len*.48,.035));stem(o,p,.002,green);for(let k of [-1,0,1]){let az=a+k*1.02,sz=len*(k===0?.75:.63),q=add(p,rad(az,len*.10,.005));stem(p,q,.0013,green);leaf(q,az,sz,sz*.32,.05,.075,green)}}function raceme(o,a,len){let tip=add(o,[0,len,0]);stem(o,tip,.003,bark,.35);for(let j=0;j<5+L*2;j++){let t=j/(5+L*2),q=mix(o,tip,t),az=a+j*2.399,p=add(q,rad(az,.012,.008));stem(q,p,.0015,bark);let axis=rad(az,.6,.8);tube(p,axis,[[0,.003],[.012,.005],[.035,.006],[.046,.002]],red,5+L*2);leaf(add(p,rad(az,.013,.022)),az,.028,.006,.83,.22,[.99,.07,.075])}}function pod(o,a){let prev=o;for(let j=0;j<4+L;j++){let t=(j+1)/(4+L),q=add(o,rad(a,.025*t,-.17*t));stem(prev,q,.003,[.18,.13,.10],.8);ball(add(q,rad(a+.8,.006)),.006,[.88,.055,.04]);leaf(q,a-.7,.018,.005,-.45,.04,[.19,.13,.09]);prev=q}}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.08*Math.sqrt(i/n),.012),top=add(base,rad(a,w*(.17+.14*rnd()),h*(.55+.25*rnd()))),prev=base,m=4+Math.round(3*d);if(dry)top=mix(base,top,.40+.25*rnd());for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.012*(1-.7*t),dry?bark:[.31,.42,.22]);prev=q;let az=a+j*2.399;stem(q,add(q,rad(az,.018,.004)),.002,bark,.025);if(!dry&&!young&&j<m)trifoliate(q,az,.17*(1-.4*t));if(t>.55&&j%2===0&&d>.2){let tip=add(q,rad(az,w*.12,h*.12));stem(q,tip,.004);if(!dry&&!young)trifoliate(tip,az,.13);if(bloom)raceme(tip,az,.16);if(fruit)pod(tip,az)}}if(bloom)raceme(top,a,.22);if(fruit)pod(top,a)}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-erythrina-herbacea",
  "scientific": "Erythrina herbacea",
  "common": "Coral Bean",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERHE4",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=ERHE4",
  "notes": "WFC upper 6 ft in dieback climates, up to 25 ft in frost-free areas; retained 4.5 ft regional target. Tuberous rootstock renews shoots after frost; root division possible but no evidence for unbounded clonal mat. Leafless spring flowers, red seeds in black constricted pods, prickles and trifoliolate leaves. Seeds toxic if ingested; no automated recruitment. Original procedural geometry, LOD approximations; current native eligibility unchanged; BONAP county maps not individually checked. Visual/browser review pending. RESUMABLE: resolve tests.errors.",
  "architectureNote": "Development changes counts of basal stems, branches and leaf/reproductive sites independently of season; no prediction of calendar maturity.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Erythrina herbacea",
    "habit": "Seasonally deciduous woody-rooted subshrub with annual shoots",
    "reference": {
      "height": [
        0,
        6
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 4.5,
      "initialHeight": 0.75,
      "initialSpread": 0.6,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ERHE4"
      ]
    ],
    "note": "WFC upper 6 ft in dieback climates, up to 25 ft in frost-free areas; retained 4.5 ft regional target. Tuberous rootstock renews shoots after frost; root division possible but no evidence for unbounded clonal mat. Leafless spring flowers, red seeds in black constricted pods, prickles and trifoliolate leaves. Seeds toxic if ingested; no automated recruitment. Installation sizes and times are editable estimates, not field rates; zero lower bound means unknown; unknown spread/foliage null."
  },
  "stageLabels": {
    "leafy": "Leafy summer",
    "young": "Leafless spring bloom",
    "mature": "Scarlet flowers / emerging foliage",
    "fall": "Split pods and red seeds",
    "dry": "Frost dieback / persistent pods"
  },
  "framing": "bounds",
  "ready": false,
  "triangleCounts": {
    "leafy": {},
    "young": {},
    "mature": {},
    "fall": {},
    "dry": {
      "high": 20300,
      "medium": 14160,
      "low": 7900
    }
  },
  "tests": {
    "baseCases": 15,
    "developmentCases": 0,
    "profilePassed": true,
    "errors": [
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined"
    ],
    "method": "Actual repository functions evaluated in connector; CLI/browser not run."
  }
};
