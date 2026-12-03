// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296), P=[],N=[],C=[],tau=2*Math.PI;
const tri=(a,b,c,col)=>{let u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...n.map(x=>x/m));C.push(...col)}};
const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)};
const tube=(a,b,w,col,k=3)=>{for(let j=0;j<k;j++){let t=j*tau/k,u=(j+1)*tau/k;const p=(v,t)=>[v[0]+w*Math.cos(t),v[1],v[2]+w*Math.sin(t)];quad(p(a,t),p(b,t),p(b,u),p(a,u),col)}};
let lod={high:0,medium:1,low:2}[detail],dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy',green=dry?[.48,.39,.22]:fall?[.48,.53,.24]:[.23,.43,.16];
for(let i=0;i<dc([54,34,20][lod],5);i++){let a=r()*tau,L=(.16+r()*.24)*(young?.65:1),spread=.07+r()*.24,w=.003+r()*.003,base=[(r()-.5)*.075,0,(r()-.5)*.075],steps=[12,8,5][lod],col=green.map(x=>x*(.85+r()*.25));const row=t=>{let d=spread*t*t,y=L*(Math.sin(t*1.9)*(.95-(dry?.45:.12)*t)),x=base[0]+Math.cos(a)*d,z=base[2]+Math.sin(a)*d,h=w*(1-t*.98)*Math.min(1,.4+t*5);return [[x-Math.sin(a)*h,y,z+Math.cos(a)*h],[x,y+h*.5,z],[x+Math.sin(a)*h,y,z-Math.cos(a)*h]]};for(let j=0;j<steps;j++){let b=row(j/steps),c=row((j+1)/steps);for(let k=0;k<2;k++){quad(b[k],c[k],c[k+1],b[k+1],col);quad(b[k+1],c[k+1],c[k],b[k],col)}}}
if(!leafy)for(let i=0;i<dc([10,7,4][lod],1);i++){let a=r()*tau,h=(.27+r()*.22)*(young?.72:1),x=(r()-.5)*.08,z=(r()-.5)*.08,lean=.025+r()*.045,at=t=>[x+Math.cos(a)*lean*t*t,h*t,z+Math.sin(a)*lean*t*t];for(let j=0;j<8;j++)tube(at(j/8),at((j+1)/8),.0013,green);let spike=dry?[.48,.32,.16]:fall?[.56,.49,.25]:[.45,.57,.23];for(let k=0;k<4;k++){let t=.58+k*.105,center=at(t),ang=a+k*2.4,off=k===3?0:.012;let tip=[center[0]+Math.cos(ang)*off,center[1]+.018,center[2]+Math.sin(ang)*off];tube(center,tip,.0008,green);let count=k===3?7:[12,8,5][lod];for(let j=0;j<count;j++){let phi=j*2.399,yy=j/count*.026,rad=k===3?.002:.0045,xx=tip[0]+Math.cos(phi)*rad,zz=tip[2]+Math.sin(phi)*rad,y=tip[1]+yy;let b=[xx,y-.003,zz],top=[xx+Math.cos(phi)*.002,y+.004,zz+Math.sin(phi)*.002];let ring=Array.from({length:4},(_,n)=>[xx+Math.cos(n*tau/4)*rad*.65,y,zz+Math.sin(n*tau/4)*rad*.65]);for(let n=0;n<4;n++){tri(b,ring[(n+1)%4],ring[n],spike);tri(top,ring[n],ring[(n+1)%4],spike)}if(k!==3)tube(top,[top[0]+Math.cos(phi)*.002,top[1]+.002,top[2]+Math.sin(phi)*.002],.0005,spike)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-carex-blanda",
  "scientific": "Carex blanda",
  "common": "Eastern Woodland Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CABL",
  "morphology": "Tufted sedge with arching folded blades, triangular culms, terminal staminate spike and lateral pistillate spikes with beaked perigynia.",
  "notes": "Original procedural interpretation; spike and perigynium geometry enlarged for visibility. Stage colors and density illustrative; primary profile not independently retrieved this run. NPSOT describes clump division and semi-evergreen foliage; Tennessee Extension describes slow reseeding. No evidence for aggressive lateral rhizomatous sward; retain individual tuft development, no automatic colony expansion. Existing palette deciduous flag differs from NPSOT semi-evergreen; brown dry foliage illustrates stress rather than guaranteed winter dieback. https://www.npsot.org/posts/native-plant/carex-blanda/ https://tnyards.utk.edu/carex-blanda/",
  "triangleCounts": {
    "leafy": {
      "high": 5184,
      "medium": 2176,
      "low": 800
    },
    "young": {
      "high": 11504,
      "medium": 5424,
      "low": 2152
    },
    "mature": {
      "high": 11504,
      "medium": 5424,
      "low": 2152
    },
    "fall": {
      "high": 11504,
      "medium": 5424,
      "low": 2152
    },
    "dry": {
      "high": 11504,
      "medium": 5424,
      "low": 2152
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Emerging spikes",
    "mature": "Fertile spikes",
    "fall": "Maturing fruit",
    "dry": "Dry foliage"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Progressively adds arching leaf blades and fertile culms within individual tuft; exact mature geometry preserved. No seed recruitment simulated.",
  "growthProfile": {
    "scientific": "Carex blanda",
    "habit": "Clump-forming woodland perennial sedge with arching blades and lateral pistillate spikes",
    "reference": {
      "height": [
        0.75,
        2
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/carex-blanda/"
      ],
      [
        "University of Tennessee Extension",
        "https://tnyards.utk.edu/carex-blanda/"
      ]
    ],
    "note": "NPSOT reports 0.75–2 ft height and 2–3 ft spread. Existing 1.5 x 1.5 ft design retained as compact envelope, not maximum; wider mature clumps may require editing. Installation and growth timing estimated. BONAP map linked by NPSOT taxon 8404; county colors not independently checked."
  },
  "growthArchitecture": true
};
