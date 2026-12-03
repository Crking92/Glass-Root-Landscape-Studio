export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...n.map(v=>v/m));C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
const [baseShoots,steps,baseCulms,grains]={high:[24,12,12,18],medium:[15,8,8,12],low:[8,5,4,7]}[detail],dry=stage==='dry',young=stage==='young',fall=stage==='fall',scale=young?.65:1;
const shoots=dc(baseShoots,2),culms=dc(baseCulms,1);
for(let i=0;i<shoots;i++){let a=rnd()*6.283,r=.22*Math.sqrt(rnd()),bx=r*Math.cos(a),bz=r*Math.sin(a);for(let k=0;k<3;k++){let ang=a+k*2.1+rnd()*.5,dx=Math.cos(ang),dz=Math.sin(ang),h=(.32+.38*rnd())*scale,reach=.12+.22*rnd(),w=.002+.003*rnd(),v=rnd(),col=dry?[.48+.12*v,.39+.08*v,.21]:[.18+.08*v,.34+.19*v,.13+.06*v],prev;for(let j=0;j<=steps;j++){let t=j/steps,x=bx+dx*reach*t*t,z=bz+dz*reach*t*t,y=h*(1.65*t-.68*t*t),b=w*(.65+.35*Math.sin(Math.PI*t))*(1-.97*t*t),row=[[x-dz*b,y,z+dx*b],[x,y+b*.5,z],[x+dz*b,y,z-dx*b]];if(prev)for(let n=0;n<2;n++){quad(prev[n],row[n],row[n+1],prev[n+1],col);quad(prev[n+1],row[n+1],row[n],prev[n],col.map(x=>x*.88));}prev=row;}}}
function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d),u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/3)+v[i]*Math.sin(k*2*Math.PI/3)));for(let k=0;k<3;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
if(stage!=='leafy')for(let i=0;i<culms;i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),r=.19*Math.sqrt(rnd()),h=(.65+.42*rnd())*scale,lean=.04+.09*rnd(),stem=fall||dry?[.49,.39,.22]:[.27,.43,.18],at=t=>[dx*(r+lean*t*t),h*t,dz*(r+lean*t*t)];for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0016,stem);
for(let k=0;k<4;k++){let p=at(.64+k*.105),male=k===3,len=(male?.055:.075)*scale,side=k%2?1:-1,tip=[p[0]-dz*.012*side,p[1]+len,p[2]+dx*.012*side];tube(p,tip,.0008,stem);let color=fall||dry?[.53,.38,.19]:male?[.49,.40,.21]:[.36,.49,.21];for(let j=0;j<grains;j++){let t=(j+.5)/grains,ang=j*2.399,x=p[0]+(tip[0]-p[0])*t+.002*Math.cos(ang),y=p[1]+len*t,z=p[2]+(tip[2]-p[2])*t+.002*Math.sin(ang),b=(male?.0015:.0025)*(.65+.35*Math.sin(Math.PI*t)),top=[x,y+.003,z],bot=[x,y-.003,z],ring=[[x+b,y,z],[x,y,z+b],[x-b,y,z],[x,y,z-b]];for(let n=0;n<4;n++){tri(top,ring[n],ring[(n+1)%4],color);tri(bot,ring[(n+1)%4],ring[n],color);}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-carex-emoryi",
  "scientific": "Carex emoryi",
  "common": "Emory's Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CAEM2",
  "morphology": "Rhizomatous wetland sedge with dispersed shoots, narrow folded blades, tall triangular culms and ascending slender spikes, terminal staminate spike.",
  "notes": "Original procedural geometry; colony footprint, spike counts and seasonal colors are artistic approximations. Wildflower Center reference assigned by queue; page not independently retrieved this run. NPSOT and Mt. Cuba Center describe vigorous underground rhizomes and wetland/streambank colony habit. Mt. Cuba trial reported indeterminate spread and potential for over six feet of lateral expansion in a season under its trial conditions; not a Central Texas rate. Regional leaf retention varies. Nominate exact-ID bounded upright sedge shoot overlay, not flat mat; proposed illustrative capacity installation/Y1/Y3/Y5/Y10/mature 0/.35/.75/1/1/1 in suitable wet soil, not measured rates. Coordinator owns implementation, no automatic off-footprint recruitment in this mesh. https://www.npsot.org/posts/native-plant/carex-emoryi/ https://mtcubacenter.org/trials/carex-for-the-mid-atlantic-region/carex-emoryi-emorys-sedge/",
  "triangleCounts": {
    "leafy": {
      "high": 6912,
      "medium": 2880,
      "low": 960
    },
    "young": {
      "high": 14976,
      "medium": 6528,
      "low": 2072
    },
    "mature": {
      "high": 14976,
      "medium": 6528,
      "low": 2072
    },
    "fall": {
      "high": 14976,
      "medium": 6528,
      "low": 2072
    },
    "dry": {
      "high": 14976,
      "medium": 6528,
      "low": 2072
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative colony",
    "young": "Emerging culms",
    "mature": "Ascending spikes",
    "fall": "Ripening spikes",
    "dry": "Dry standing sedge"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing dispersed leafy shoots and flowering culms within plant footprint; original mature geometry preserved. No colony simulation in generator.",
  "growthProfile": {
    "scientific": "Carex emoryi",
    "habit": "Rhizomatous perennial wetland sedge with dispersed shoots",
    "reference": {
      "height": [
        1,
        4
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2.5,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/carex-emoryi/"
      ],
      [
        "Mt. Cuba Center trial",
        "https://mtcubacenter.org/trials/carex-for-the-mid-atlantic-region/carex-emoryi-emorys-sedge/"
      ]
    ],
    "note": "NPSOT lists 1–4 ft height and 1–3 ft spread; spread is a design footprint, not a biological maximum (Mt. Cuba observed indeterminate spread). Retain 2.5 x 2.5 ft target; stock/timing estimates. BONAP map linked by NPSOT taxon 8490; county colors not independently checked."
  },
  "growthArchitecture": true
};
