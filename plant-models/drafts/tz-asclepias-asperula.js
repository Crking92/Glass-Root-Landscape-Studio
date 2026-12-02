// Original procedural species mesh; no external textures or copied assets.
export function buildSpecies(seed=42,stage="mature",detail="high",development=1){
 const hi=detail==="high",md=detail==="medium",v=[],n=[],c=[],T=2*Math.PI;let state=seed>>>0;
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),r=(a,b)=>a+(b-a)*rand(),reset=(i,s)=>{state=(Math.imul(seed+s,2654435761)^Math.imul(i+1,1597334677))>>>0;rand()};
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),tone=(a,t)=>a.map(x=>Math.max(0,Math.min(1,x*t))),rad=(a,s,y=0)=>[Math.cos(a)*s,y,Math.sin(a)*s];
 function tri(a,b,d,col){const q=cross(sub(b,a),sub(d,a)),l=Math.hypot(...q);if(l<1e-12)return;const normal=mul(q,1/l);for(const p of [a,b,d]){v.push(...p);n.push(...normal);c.push(...col)}}
 function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
 function frame(d){const u=unit(cross(d,Math.abs(d[1])>.92?[1,0,0]:[0,1,0]));return [u,cross(d,u)]}
 function tube(a,b,ra,rb,col,sides=4){const d=unit(sub(b,a)),[u,w]=frame(d),ring=(p,r,i)=>add(p,add(mul(u,r*Math.cos(i*T/sides)),mul(w,r*Math.sin(i*T/sides))));for(let i=0;i<sides;i++)quad(ring(a,ra,i),ring(a,ra,i+1),ring(b,rb,i+1),ring(b,rb,i),tone(col,.90+.12*Math.cos(i*T/sides)))}
 const winter=stage==="dry",leafy=stage==="leafy",early=stage==="young",fall=stage==="fall",green=[.36,.51,.25],stemcol=winter?[.51,.44,.31]:[.49,.57,.33];
 function blade(p,phi,id){reset(id,31);const len=r(.075,.145),wid=r(.006,.012),d=unit(rad(phi,1,r(.05,.65))),side=rad(phi+Math.PI/2,1),up=unit(cross(d,side)),col=tone(green,r(.84,1.15)),steps=hi?10:md?6:4;let prev;const mid=t=>add(p,add(mul(d,len*t),mul(up,len*.12*Math.sin(Math.PI*t)-len*.12*t*t)));
 for(let j=0;j<=steps;j++){const t=j/steps,h=wid*Math.pow(Math.sin(Math.PI*t),.78)*(1.16-.32*t),q=mid(t),row=[add(q,mul(side,-h)),add(q,mul(up,h*.17)),add(q,mul(side,h))];if(prev){quad(prev[0],prev[1],row[1],row[0],tone(col,1.06));quad(prev[1],prev[2],row[2],row[1],tone(col,.90))}prev=row}
 if(hi)for(let j=0;j<5;j++)tube(add(mid(j/5),mul(up,.0005)),add(mid((j+1)/5),mul(up,.0005)),.00045*(1-j/6),.0003*(1-j/6),tone(col,1.22),3);
 }
 function flower(p,d,id,bud){reset(id,71);const [u,w]=frame(d),s=hi?1:md?1.13:1.25,col=tone([.79,.83,.55],r(.88,1.10)),hood=tone([.43,.19,.32],r(.86,1.13));const base=add(p,mul(d,.0015));
 if(bud){tube(p,add(p,mul(d,.007)),.0028,.0019,col,5);return;}
 for(let j=0;j<5;j++){const a=j*T/5,dir=add(mul(u,Math.cos(a)),mul(w,Math.sin(a))),side=add(mul(u,-Math.sin(a)),mul(w,Math.cos(a))),mid=add(base,add(mul(dir,.0065*s),mul(d,.0025*s))),tip=add(base,add(mul(dir,.0085*s),mul(d,.007*s))),l=add(mid,mul(side,.0034*s)),rr=sub(mid,mul(side,.0034*s));tri(base,l,mid,col);tri(base,mid,rr,col);tri(l,tip,mid,tone(col,1.06));tri(mid,tip,rr,col);
 const a0=add(base,mul(dir,.0022*s)),a1=add(a0,add(mul(dir,.0021*s),mul(d,.001*s))),a2=add(a1,mul(d,.005*s)),a3=add(a2,add(mul(dir,-.0013*s),mul(d,.001*s)));tube(a0,a1,.0009*s,.0012*s,hood,4);tube(a1,a2,.0012*s,.0010*s,hood,4);tube(a2,a3,.0010*s,.00045*s,hood,4);}
 tube(base,add(base,mul(d,.0055*s)),.0018*s,.0013*s,[.84,.84,.62],5);
 }
 function umbel(p,phi,id){reset(id,61);const q=add(p,rad(phi,.018,r(.045,.085)));tube(p,q,.002,.0015,stemcol,5);const count=hi?27:md?17:10;for(let j=0;j<count;j++){const a=j*2.399,cos=(j+.5)/count,rr=Math.sqrt(1-cos*cos),d=unit(rad(a,rr,cos)),dist=r(.020,.028),tip=add(q,mul(d,dist));tube(q,tip,.00065,.0004,stemcol,3);flower(tip,d,id*100+j,early&&j%3!==0);}}
 function pod(p,phi,id){reset(id,81);const length=r(.075,.112),width=r(.009,.013),a=phi+r(-.4,.4),d=unit(rad(a,.25,1)),[u,w]=frame(d),steps=hi?12:md?8:6,sides=hi?8:6,col=fall?[.51,.64,.30]:[.53,.43,.30],at=(t,j)=>{const center=add(p,add(mul(d,length*t),mul(u,length*.42*t*t))),rr=width*Math.pow(Math.sin(Math.PI*t),.70)*(1.2-.38*t);return add(center,add(mul(u,rr*Math.cos(j*T/sides)),mul(w,rr*Math.sin(j*T/sides))));};for(let k=0;k<steps;k++)for(let j=0;j<sides;j++)quad(at(k/steps,j),at(k/steps,j+1),at((k+1)/steps,j+1),at((k+1)/steps,j),tone(col,.91+.12*Math.cos(j*T/sides)));}
 reset(0,17);const scale=r(.90,1.12),stems=Math.max(1,Math.round((hi?9:md?7:5)*(.22+.78*development)));
 for(let i=0;i<stems;i++){reset(i,43);const phi=i*2.399+r(-.25,.25),H=r(.20,.42)*scale,R=r(.16,.36)*scale,base=rad(phi,r(.005,.035)),at=t=>add(base,rad(phi+.10*Math.sin(t*3),R*t**1.14,H*(.30*t+.70*t*t)));let prev=at(0);for(let j=1;j<=8;j++){const p=at(j/8);tube(prev,p,.004*(1-.68*(j-1)/8),.004*(1-.68*j/8),stemcol,hi?6:4);prev=p;}
 const nodes=Math.max(3,Math.round((hi?12:md?9:7)*(.55+.45*development)));for(let j=0;j<nodes;j++){reset(i*100+j,53);const t=.10+.80*j/(nodes-1),p=at(t),a=phi+j*2.399+r(-.16,.16);if(!winter){const q=add(p,rad(a,r(.004,.009),.002));tube(p,q,.0009,.0006,stemcol,3);blade(q,a,i*100+j);if(j%5===0){const b=add(p,rad(a+Math.PI,.006,.002));tube(p,b,.0009,.0006,stemcol,3);blade(b,a+Math.PI,i*100+j+1000);}}}
 if(!leafy&&!winter&&!fall)umbel(at(1),phi,i);
 if(fall||winter&&i%3===0){const p=at(.95);for(let j=0;j<(i%3===0?2:1);j++){const a=phi+j*1.1,q=add(p,rad(a,.025,.012));tube(p,q,.0017,.001,stemcol,4);pod(q,a,i*3+j);}}
 }
 return {positions:new Float32Array(v),normals:new Float32Array(n),colors:new Float32Array(c)};
}
export const metadata = {
  "id": "tz-asclepias-asperula",
  "scientific": "Asclepias asperula",
  "common": "Antelope-horns milkweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASAS",
  "morphology": "https://yavapaiplants.extension.arizona.edu/asclepias-asperula",
  "notes": "Original procedural interpretation of low spreading to ascending stems, irregularly alternate narrow lanceolate leaves, compact rounded greenish-white umbels, five bowl-forming petals and curved purple hoods, and ascending curved spindle-shaped follicles. Purple hood color is illustrative of regional plants, not a subspecies determination. Winter stalk and pod persistence, flower counts and minor dimensions are artistic choices; hairs, pollinia and seed floss omitted.",
  "triangleCounts": {
    "leafy": {
      "high": 10584,
      "medium": 2450,
      "low": 1130
    },
    "young": {
      "high": 25902,
      "medium": 10304,
      "low": 4780
    },
    "mature": {
      "high": 48582,
      "medium": 21084,
      "low": 8980
    },
    "fall": {
      "high": 12792,
      "medium": 3370,
      "low": 1606
    },
    "dry": {
      "high": 1968,
      "medium": 1000,
      "low": 592
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "fall": "Fall / curved seed pods",
    "dry": "Winter / dry stems and pods"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Installation has fewer spreading stems and leaf nodes, with increasing shoot count and alternating foliage as development advances. Seasonal reproductive states remain independent; not observed age-specific counts.",
  "growthProfile": {
    "scientific": "Asclepias asperula",
    "habit": "Sprawling stem clump",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2,
      "initialHeight": 0.35,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ASAS"
      ]
    ],
    "note": "Upright and sprawling stems share a low clump. Target spread is a design allowance; a separate published spread range has not been verified."
  }
};
