// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[];
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=n.map(v=>v/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
 const [matureCount,steps,grains]={high:[14,12,18],medium:[9,8,12],low:[5,5,8]}[detail];
 const count=Math.max(1,Math.round(matureCount*(.23+.77*development)));
 const dry=stage==='dry',young=stage==='young',fall=stage==='fall',leafy=stage==='leafy';
 const stem=dry||fall?[.57,.43,.25]:[.28,.43,.19],grain=dry||fall?[.69,.53,.31]:[.40,.53,.24];
 function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/3)+v[i]*Math.sin(k*2*Math.PI/3)));for(let k=0;k<3;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
 for(let i=0;i<count;i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),h=(.68+.48*rnd())*(young?.76:leafy?.62:1),r=.035+.09*rnd(),reach=.10+.13*rnd(),v=rnd();
 const at=t=>[dx*(r+reach*t*t),h*t,dz*(r+reach*t*t)];
 for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0018,stem);
 for(let k=0;k<Math.max(1,Math.round((dry?2:4)*(.55+.45*development)));k++){let p=at(.08+k*.17),ang=a+k*Math.PI+.35,ex=Math.cos(ang),ez=Math.sin(ang),len=.19+.16*rnd(),w=.004+.003*rnd(),col=dry?[.52,.40,.23]:[.16+.08*v,.34+.13*v,.16+.06*v];let prev;
 for(let j=0;j<=steps;j++){let t=j/steps,x=p[0]+ex*len*t*.82,z=p[2]+ez*len*t*.82,y=p[1]+len*(1.15*t-.95*t*t),b=w*(.8+.2*Math.sin(Math.PI*t))*(1-.98*t*t),row=[[x-ez*b,y,z+ex*b],[x,y+b*.35,z],[x+ez*b,y,z-ex*b]];if(prev)for(let q=0;q<2;q++){quad(prev[q],row[q],row[q+1],prev[q+1],col);quad(prev[q+1],row[q+1],row[q],prev[q],col.map(x=>x*.87));}prev=row;}}
 if(leafy)continue;
 let base=at(1),len=.15+.06*rnd(),bend=young?1.0:2.65;
 const spike=t=>[base[0]+dx*len*(1-Math.cos(bend*t))/bend,base[1]+len*Math.sin(bend*t)/bend,base[2]+dz*len*(1-Math.cos(bend*t))/bend];
 for(let j=0;j<steps;j++)tube(spike(j/steps),spike((j+1)/steps),.0014,stem);
 for(let j=0;j<grains;j++){let t=.06+.88*j/grains,p=spike(t),side=j%2?1:-1,tx=dx*Math.sin(bend*t),ty=Math.cos(bend*t),tz=dz*Math.sin(bend*t);
 for(let f=0;f<2;f++){let off=side*(.004+f*.003),b=[p[0]-dz*off,p[1],p[2]+dx*off],tip=[b[0]+tx*.013-dz*side*.004,b[1]+ty*.013,b[2]+tz*.013+dx*side*.004],mid=b.map((x,k)=>(x+tip[k])/2),w=.0024;
 let ring=[[mid[0]+dx*w,mid[1],mid[2]+dz*w],[mid[0]-dz*w,mid[1]+w,mid[2]+dx*w],[mid[0]-dx*w,mid[1],mid[2]-dz*w],[mid[0]+dz*w,mid[1]-w,mid[2]-dx*w]];
 for(let n=0;n<4;n++){tri(b,ring[n],ring[(n+1)%4],grain);tri(tip,ring[(n+1)%4],ring[n],grain);}
 let awn=.035+.018*rnd(),end=[tip[0]+tx*awn-dz*side*.018,tip[1]+ty*awn-.012,tip[2]+tz*awn+dx*side*.018];tube(tip,end,.00035,grain);
 }}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-elymus-canadensis",
  "scientific": "Elymus canadensis",
  "common": "Canada Wildrye",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ELCA4",
  "morphology": "Cool-season perennial with erect to arching culms, alternate linear leaves and heavy nodding terminal spikes bearing long awns; typical culms 0.6–1.2 m. Wildflower Center species description verified.",
  "notes": "Adapted original Carex folded-blade and tube primitives; replaced basal sedge foliage and hanging lateral spikes with alternate culm leaves and curved terminal rachis with paired stylized florets and awns. Counts, curvature, colors and seasonal transitions are artistic approximations, not diagnostic measurements.",
  "triangleCounts": {
    "leafy": {
      "high": 6384,
      "medium": 2736,
      "low": 950
    },
    "young": {
      "high": 14448,
      "medium": 6192,
      "low": 2220
    },
    "mature": {
      "high": 14448,
      "medium": 6192,
      "low": 2220
    },
    "fall": {
      "high": 14448,
      "medium": 6192,
      "low": 2220
    },
    "dry": {
      "high": 11760,
      "medium": 5040,
      "low": 1820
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
    "young": "Emerging green spikes",
    "mature": "Nodding awned spikes",
    "fall": "Tan ripening spikes",
    "dry": "Dry standing culms"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases culm count and leaf sites on each culm; nodding spikes and long awns are preserved. Counts illustrative.",
  "growthProfile": {
    "scientific": "Elymus canadensis",
    "habit": "Cool-season short-lived perennial bunchgrass with arching culms and nodding awned spikes",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=elca4"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/elymus-canadensis/"
      ]
    ],
    "note": "Wildflower Center gives 2–4 ft height and describes quick establishment; NC State gives 2–5 ft height and 2–3 ft spread. Height includes reproductive culms. Nursery size and time to target are editable estimates; short lifespan, recruitment and rhizome spread not simulated."
  }
};
