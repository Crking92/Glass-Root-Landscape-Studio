// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
 let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296), P=[],N=[],C=[];
 const sub=(a,b)=>a.map((v,i)=>v-b[i]), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=n.map(v=>v/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}

 const [stems,steps,rays,segments]=({high:[5,9,12,12],medium:[4,6,10,8],low:[3,4,8,5]})[detail];
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy';
 const green=dry?[.42,.32,.17]:fall?[.38,.43,.15]:[.22,.43,.15];
 const tau=2*Math.PI;
 function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/3)+v[i]*Math.sin(k*2*Math.PI/3)));for(let k=0;k<3;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}

 for(let i=0;i<stems;i++){
 const a=rnd()*tau,dx=Math.cos(a),dz=Math.sin(a),h=(.45+.35*rnd())*(leafy?.58:young?.78:1),reach=.04+.16*rnd();
 const at=t=>[dx*(.012+reach*t*t),h*t,dz*(.012+reach*t*t)];
 for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0025,green);
 if(!dry)for(let j=0;j<7;j++){
 const t=.09+j*.105,p=at(t),b=a+j*2.4,ux=Math.cos(b),uz=Math.sin(b),len=(.13-.065*t)*(.8+.4*rnd()),w=.019*(1-.45*t);
 // Sessile auriculate base wraps around the stem; folded lanceolate blade.
 let prev;
 for(let k=0;k<=steps;k++){let v=k/steps,wide=w*(.28+.72*Math.sin(Math.PI*v))*(1-.98*v),x=p[0]+ux*len*v,z=p[2]+uz*len*v,y=p[1]+len*(.5*v-.65*v*v);
 let row=[[x-uz*wide,y,z+ux*wide],[x,y+.003*Math.sin(Math.PI*v),z],[x+uz*wide,y,z-ux*wide]];
 if(prev)for(let n=0;n<2;n++){quad(prev[n],row[n],row[n+1],prev[n+1],green);quad(prev[n+1],row[n+1],row[n],prev[n],green.map(x=>x*.83));}prev=row;}
 const back=[p[0]-ux*.008,p[1]+.006,p[2]-uz*.008];
 tri(back,[p[0]-uz*.009,p[1]+.009,p[2]+ux*.009],[p[0]+ux*.012,p[1],p[2]+uz*.012],green);
 tri(back,[p[0]+ux*.012,p[1],p[2]+uz*.012],[p[0]+uz*.009,p[1]+.009,p[2]-ux*.009],green);
 }
 if(leafy)continue;
 const p=at(1),rad=young?.008:.012,ht=young?.014:.033;
 const ring=(j,k)=>{let t=j/segments,b=k*tau/segments,rr=rad*(.72+.38*Math.sin(Math.PI*t))*(1-.91*t*t);return [p[0]+rr*Math.cos(b),p[1]+ht*t,p[2]+rr*Math.sin(b)]};
 for(let j=0;j<segments;j++)for(let k=0;k<segments;k++){const col=dry||fall?[.28,.19,.10]:young?[.35,.43,.16]:[.29+.04*(j%2),.15,.065];quad(ring(j,k),ring(j,k+1),ring(j+1,k+1),ring(j+1,k),col);}
 if(!dry&&!fall&&!young)for(let k=0;k<rays;k++){let b=k*tau/rays+.12*rnd(),ux=Math.cos(b),uz=Math.sin(b),len=.032+.014*rnd(),prev;
 for(let j=0;j<=steps;j++){let t=j/steps,rr=rad+len*t,w=.007*(.35+.65*Math.sin(Math.PI*t))*(1-.85*t*t),x=p[0]+ux*rr,z=p[2]+uz*rr,y=p[1]-.027*t*t;
 const row=[[x-uz*w,y,z+ux*w],[x,y+.002*Math.sin(Math.PI*t),z],[x+uz*w,y,z-ux*w]],col=t<.28?[.66,.29,.06]:[.98,.72,.075];
 if(prev)for(let n=0;n<2;n++){quad(prev[n],row[n],row[n+1],prev[n+1],col);quad(prev[n+1],row[n+1],row[n],prev[n],col.map(x=>x*.88));}prev=row;}
 }
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-dracopis-amplexicaulis",
  "scientific": "Dracopis amplexicaulis",
  "common": "Clasping Coneflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DRAM",
  "morphology": "Upright annual forb with alternate sessile clasping lanceolate leaves, elongated dark disk cones and drooping yellow ray florets with darker bases.",
  "notes": "Adapted original Carex folded ribbon, tube and triangle primitives into clasping leaves and coneflower heads. Stem counts, leaf dimensions, disk surface, ray count and stage transitions are artistic approximations. Wildflower Center gallery confirms species listing; detailed morphology page not verified. No imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 2860,
      "medium": 1544,
      "low": 786
    },
    "young": {
      "high": 4300,
      "medium": 2056,
      "low": 936
    },
    "mature": {
      "high": 8620,
      "medium": 3976,
      "low": 1704
    },
    "fall": {
      "high": 4300,
      "medium": 2056,
      "low": 936
    },
    "dry": {
      "high": 1710,
      "medium": 656,
      "low": 222
    }
  },
  "tests": {
    "combinations": 15,
    "seedRepeatability": true,
    "seedVariation": true,
    "finiteBuffers": true,
    "unitNormals": true
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Budding",
    "mature": "Flowering",
    "fall": "Ripening heads",
    "dry": "Dry stems and heads"
  },
  "framing": "bounds",
  "ready": true
};
