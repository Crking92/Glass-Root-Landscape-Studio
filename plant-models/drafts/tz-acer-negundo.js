export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0; const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
const tri=(a,b,d,col)=>{let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}};
const lod={high:10,medium:7,low:4}[detail]||10, scale=stage==='young'?.48:1;
const bark=[.39,.35,.29], green=stage==='fall'?[.68,.65,.25]:[.36,.58,.23];
function tube(a,b,ra,rb,col){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);for(let j=0;j<lod;j++){let ring=t=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),x=ring(j*6.283185/lod),y=ring((j+1)*6.283185/lod),A=add(a,mul(x,ra)),B=add(a,mul(y,ra)),C=add(b,mul(y,rb)),D=add(b,mul(x,rb));tri(A,B,C,col);tri(A,C,D,col)}}
function blade(a,dir,len,width,col){let u=unit(dir),v=unit(cross(u,[0,1,.12])),tip=add(a,mul(u,len));let prevL=a,prevR=a,prevM=a;const steps=lod===4?3:4;for(let j=1;j<=steps;j++){let t=j/steps,m=add(add(a,mul(u,len*t)),[0,.012*Math.sin(Math.PI*t),0]),w=width*Math.pow(Math.sin(Math.PI*t),.85)*(j%2?.76:1),L=add(m,mul(v,w)),R=add(m,mul(v,-w));if(j===steps)L=R=tip;tri(prevL,prevM,L,col);tri(prevM,m,L,col);tri(prevM,prevR,R,col);tri(prevM,R,m,col);prevL=L;prevR=R;prevM=m}}
function leaf(a,ang){let u=[Math.cos(ang),-.12,Math.sin(ang)],v=[-Math.sin(ang),0,Math.cos(ang)],len=.19+rnd()*.13,count=rnd()<.25?1:rnd()<.8?2:3;let end=add(a,mul(u,len));tube(a,end,.002,.001,[.43,.57,.24]);let col=green.map(x=>x*(.83+.17*rnd()));for(let k=0;k<count;k++){let base=add(a,mul(u,len*(.28+.55*k/count)));for(let sign of [-1,1])blade(base,add(mul(u,.55),mul(v,sign)),.10+rnd()*.055,.035,col)}blade(end,u,.15,.044,col)}
function fruit(a){for(let j=0;j<4;j++){let b=add(a,[(rnd()-.5)*.07,-.06-j*.035,(rnd()-.5)*.07]);tube(a,b,.0015,.001,[.55,.48,.25]);for(let sign of [-1,1])blade(b,[sign*.45,-1,.12],.045,.009,[.69,.61,.32])}}
const base=[0,0,0],fork=[.12,1.55,.06];tube(base,fork,.29,.19,bark);
for(let i=0;i<grow(2,7);i++){let angle=i*2.399+rnd()*.55,rad=1.4+rnd()*1.2,h=3.5+rnd()*1.8,mid=[Math.cos(angle)*rad*.45,h*.66,Math.sin(angle)*rad*.45],end=[Math.cos(angle)*rad,h,Math.sin(angle)*rad];tube(i<2?base:fork,mid,.13,.075,bark);tube(mid,end,.075,.027,bark);
for(let j=0;j<grow(2,6);j++){let t=.22+j*.72/Math.max(1,grow(2,6)-1),a=add(mid,mul(sub(end,mid),t)),ang=angle+(j%2?1:-1)*(.6+rnd()),b=add(a,[Math.cos(ang)*( .65+rnd()*.6),.35+rnd()*.8,Math.sin(ang)*(.65+rnd()*.6)]);tube(a,b,.027,.009,bark);
for(let k=0;k<grow(2,Math.floor(lod/2)+3);k++){let t2=(k+1)/grow(2,Math.floor(lod/2)+3),q=add(a,mul(sub(b,a),t2)),aa=ang+k*2.399;let twig=add(q,[Math.cos(aa)*.28,.18,Math.sin(aa)*.28]);tube(q,twig,.006,.002,[.42,.46,.29]);if(stage!=='dry'){for(let l=0;l<3;l++){let z=add(q,mul(sub(twig,q),(l+1)/3));leaf(z,aa+l*.7);leaf(z,aa+l*.7+Math.PI)}}if((stage==='fall'||stage==='dry')&&k%4===0)fruit(twig);
}}}
return {positions:new Float32Array(p.map(x=>x*scale)),normals:new Float32Array(n),colors:new Float32Array(c)};
}
export const metadata={
  "id": "tz-acer-negundo",
  "scientific": "Acer negundo",
  "common": "Box Elder",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACNE2",
  "morphology": "Irregular spreading deciduous tree, opposite pinnate leaves with 3–7 toothed leaflets, paired winged fruits in drooping clusters.",
  "notes": "Original artistic crown and bark geometry; illustrative female fruiting tree, no male flowers represented. Seasonal states are not calendar predictions. Growth retrofit: Development adds irregular scaffold limbs, secondary branches and compound leaf-bearing twigs; reduced tessellation. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 203060,
      "medium": 142326,
      "low": 85536
    },
    "young": {
      "high": 203060,
      "medium": 142326,
      "low": 85536
    },
    "mature": {
      "high": 203060,
      "medium": 142326,
      "low": 85536
    },
    "fall": {
      "high": 219860,
      "medium": 157270,
      "low": 95928
    },
    "dry": {
      "high": 25332,
      "medium": 19782,
      "low": 12888
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Mature",
    "fall": "Fall fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds irregular scaffold limbs, secondary branches and compound leaf-bearing twigs; reduced tessellation.",
  "growthProfile": {
    "scientific": "Acer negundo",
    "habit": "Irregular spreading deciduous maple with opposite pinnate leaves and paired winged fruit.",
    "reference": {
      "height": [
        0,
        50
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 48,
      "spread": 40,
      "initialHeight": 6,
      "initialSpread": 4,
      "heightYears": 15,
      "spreadYears": 18
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=acne2"
      ]
    ],
    "note": "Source gives upper height; width unverified. Existing palette dimensions retained. Reduced leaf panels and branch subdivisions to fit existing budgets; visual canopy review required. Stock dimensions and growth durations are editable estimates."
  }
};
