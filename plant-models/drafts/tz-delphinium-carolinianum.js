// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[];
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,t)=>a.map(v=>v*t);
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=n.map(v=>v/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
const [sides,steps,leaves,flowers]= {high:[8,6,9,12],medium:[5,4,7,9],low:[3,3,5,6]}[detail];
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy',green=fall?[.38,.39,.16]:[.16,.38,.19],stem=dry?[.46,.34,.19]:green;
function tube(a,b,r0,r1,col){let d=sub(b,a),m=Math.hypot(...d);if(m<1e-8)return;let u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);u=mul(u,1/Math.hypot(...u));let v=mul(cross(d,u),1/m);let ring=(p,k,r)=>add(p,add(mul(u,r*Math.cos(k*2*Math.PI/sides)),mul(v,r*Math.sin(k*2*Math.PI/sides))));for(let k=0;k<sides;k++)quad(ring(a,k,r0),ring(a,k+1,r0),ring(b,k+1,r1),ring(b,k,r1),col);}
function blade(p,dir,len,w,col){let side=[-dir[2],0,dir[0]],prev;for(let j=0;j<=steps;j++){let t=j/steps,mid=add(p,add(mul(dir,len*t),[0,.012*Math.sin(Math.PI*t),0])),b=w*(.04+.96*Math.sin(Math.PI*t));let row=[add(mid,mul(side,b)),add(mid,[0,b*.22,0]),add(mid,mul(side,-b))];if(prev)for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],mul(col,.85));}prev=row;}}
function leaf(p,a,l){let dir=[Math.cos(a),.22,Math.sin(a)],hub=add(p,mul(dir,l*.45));tube(p,hub,.0012,.0007,green);for(let k=-2;k<=2;k++){let ang=a+k*.47,d=[Math.cos(ang),.13,Math.sin(ang)],len=l*(.65-.12*Math.abs(k));blade(hub,d,len,len*.075,green);if(detail!=='low'&&Math.abs(k)<2)for(let sign of [-1,1]){let b=ang+sign*.55;blade(add(hub,mul(d,len*.35)),[Math.cos(b),.12,Math.sin(b)],len*.48,len*.035,green);}}}
let stems=2+Math.floor(rnd()*2);
for(let i=0;i<stems;i++){let a=rnd()*6.283,h=(.55+.32*rnd())*(young?.65:1),lean=.035+.06*rnd(),dx=Math.cos(a),dz=Math.sin(a),at=t=>[dx*(.018+lean*t*t),h*t,dz*(.018+lean*t*t)];
if(!dry)for(let j=0;j<leaves;j++){let t=leafy?.03+j/leaves*.13:.035+j/leaves*.48;leaf(at(t),a+j*2.399,.105*(1-.65*j/leaves));}
if(leafy)continue;
for(let j=0;j<steps*2;j++){let t=j/(steps*2),u=(j+1)/(steps*2);tube(at(t),at(u),.003*(1-.7*t),.003*(1-.7*u),stem);}
for(let j=0;j<flowers;j++){let t=.58+.40*j/flowers,b=a+j*2.399,dir=[Math.cos(b),0,Math.sin(b)],side=[-dir[2],0,dir[0]],p=at(t),q=add(p,add(mul(dir,.035*(1-.45*j/flowers)),[0,.012,0]));tube(p,q,.0013,.0007,stem);
if(dry||fall){for(let k=-1;k<=1;k++)tube(q,add(q,add(mul(side,k*.005),[0,.016,0])),.003,.001,dry?[.48,.34,.18]:[.35,.43,.19]);continue;}
let col=[.68+.15*rnd(),.72,.91],rad=young?.006:.014*(1-.35*j/flowers);
for(let k=0;k<5;k++){let ang=k*2*Math.PI/5,axis=add(mul(side,Math.cos(ang)),[0,Math.sin(ang),0]),perp=add(mul(side,-Math.sin(ang)),[0,Math.cos(ang),0]),tip=add(q,add(mul(axis,rad),mul(dir,.003))),mid=add(q,mul(axis,rad*.55));let left=add(mid,mul(perp,rad*.29)),right=add(mid,mul(perp,-rad*.29));quad(q,left,tip,right,col);quad(q,right,tip,left,col);}
tube(q,add(q,add(mul(dir,-rad*1.25),[0,rad*.45,0])),rad*.19,rad*.055,col);
for(let k of [-1,1]){let tip=add(q,add(mul(side,k*rad*.22),add(mul(dir,.004),[0,rad*.42,0])));tri(q,add(tip,mul(side,.002)),tip,[.32,.39,.65]);}
}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-delphinium-carolinianum",
  "scientific": "Delphinium carolinianum",
  "common": "Larkspur",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DECA3",
  "morphology": "Herbaceous upright racemes, palmately divided narrow-lobed leaves, pale blue-white spurred flowers and clustered follicles.",
  "notes": "Original folded blade and tube primitives adapted from Cherokee sedge. Wildflower Center Bexar specimen https://www.wildflower.org/herbaria/show.php?id=46 documents bluish-white flowers; exact leaf dissection, stem count, flower proportions and seasonal states are artistic approximations. Full primary profile not verified. No imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 9792,
      "medium": 5068,
      "low": 1260
    },
    "young": {
      "high": 11472,
      "medium": 5984,
      "low": 1740
    },
    "mature": {
      "high": 11472,
      "medium": 5984,
      "low": 1740
    },
    "fall": {
      "high": 11712,
      "medium": 5948,
      "low": 1620
    },
    "dry": {
      "high": 1920,
      "medium": 880,
      "low": 360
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
    "leafy": "Basal foliage",
    "young": "Emerging racemes",
    "mature": "Spurred flowers",
    "fall": "Ripening follicles",
    "dry": "Dry stalks"
  },
  "framing": "bounds",
  "ready": true
};
