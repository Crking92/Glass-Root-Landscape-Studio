// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296), P=[],N=[],C=[];
 const sub=(a,b)=>a.map((v,i)=>v-b[i]), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=n.map(v=>v/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
 const lod={high:[76,12,10,12],medium:[48,8,7,8],low:[26,5,4,5]}[detail], [matureCount,steps,matureCulms,grains]=lod,count=Math.max(5,Math.round(matureCount*(.24+.76*development))),culms=Math.max(1,Math.round(matureCulms*(.25+.75*development)));
 const dry=stage==='dry', young=stage==='young', fall=stage==='fall';
 for(let i=0;i<count;i++){let a=rnd()*Math.PI*2,dx=Math.cos(a),dz=Math.sin(a),r=.015+.065*rnd(),h=(.19+.13*rnd())*(young?.72:1),reach=.09+.24*rnd(),w=.003+.004*rnd(),v=rnd(),col=dry&&v<.35?[.48,.40,.23]:[.13+.10*v,.29+.18*v,.09+.07*v];let prev;
 for(let j=0;j<=steps;j++){let t=j/steps,x=dx*(r+reach*t*t),z=dz*(r+reach*t*t),y=h*(1.65*t-.75*t*t),b=w*(.35+.65*Math.sin(Math.PI*t))*(1-.94*t*t),row=[[x-dz*b,y,z+dx*b],[x,y+b*.48,z],[x+dz*b,y,z-dx*b]];if(prev){for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],col.map(v=>v*.87));}}prev=row;}}
 function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/3)+v[i]*Math.sin(k*2*Math.PI/3)));for(let k=0;k<3;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
 if(stage!=='leafy')for(let i=0;i<(dry?Math.ceil(culms*.6):culms);i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),h=(.35+.10*rnd())*(young?.8:1),r=.07+.12*rnd(),stem=fall||dry?[.48,.39,.21]:[.25,.40,.13],at=t=>[dx*(.035+r*t*t),h*(1.55*t-.55*t*t),dz*(.035+r*t*t)];for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0014,stem);
 for(let k=0;k<3;k++){let p=at(.70+k*.14),len=.045+.025*rnd(),side=k%2?1:-1,tip=[p[0]+dx*.025-dz*.018*side,p[1]-len,p[2]+dz*.025+dx*.018*side];tube(p,tip,.0009,stem);let color=fall||dry?[.55,.43,.22]:young?[.36,.48,.19]:[.48,.56,.24];for(let j=0;j<grains;j++){let t=.30+.70*j/grains,ang=j*2.4,x=p[0]+(tip[0]-p[0])*t+.003*Math.cos(ang),y=p[1]+(tip[1]-p[1])*t,z=p[2]+(tip[2]-p[2])*t+.003*Math.sin(ang),b=.0025*(1-.45*t),top=[x,y+.004,z],bot=[x,y-.004,z];let ring=[[x+b,y,z],[x,y,z+b],[x-b,y,z],[x,y,z-b]];for(let n=0;n<4;n++){tri(top,ring[n],ring[(n+1)%4],color);tri(bot,ring[(n+1)%4],ring[n],color);}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-carex-cherokeensis",
  "scientific": "Carex cherokeensis",
  "common": "Cherokee Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CACH3",
  "morphology": "Evergreen tuft with arching narrow blades and pendulous reproductive stalks; flowering height about 0.46 m, vegetative about 0.30 m.",
  "notes": "Original procedural geometry; folded blades, triangular culms and stylized hanging fruit spikes. Grain counts and drought browning are illustrative, not calendar phenology. No imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 7296,
      "medium": 3072,
      "low": 1040
    },
    "young": {
      "high": 11076,
      "medium": 4878,
      "low": 1712
    },
    "mature": {
      "high": 11076,
      "medium": 4878,
      "low": 1712
    },
    "fall": {
      "high": 11076,
      "medium": 4878,
      "low": 1712
    },
    "dry": {
      "high": 9564,
      "medium": 4362,
      "low": 1544
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Emerging spikes",
    "mature": "Hanging green spikes",
    "fall": "Ripening spikes",
    "dry": "Evergreen with dry remnants"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases arching blade count and reproductive culms. Mature spike architecture and seasonal appearances preserved; blade and culm counts illustrative.",
  "growthProfile": {
    "scientific": "Carex cherokeensis",
    "habit": "Arching evergreen to semi-evergreen sedge clump with pendulous reproductive spikes",
    "reference": {
      "height": [
        0,
        1.5
      ],
      "spread": [
        1,
        2.5
      ],
      "foliage": [
        0,
        1
      ]
    },
    "design": {
      "height": 1.5,
      "spread": 1.75,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=CACH3"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/carex-cherokeensis/"
      ]
    ],
    "note": "Wildflower Center gives upper flowering height 18 inches and nonflowering height 12 inches; NC State lists spread 1–2.5 ft. Design height includes flowering stems; single-height normalization can overstate leafy height. Stock size and timing are editable design estimates."
  }
};
