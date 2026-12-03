// MIT original procedural species draft. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,P=[],N=[],C=[],T=2*Math.PI;let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,w,y)=>[Math.cos(a)*w,y,Math.sin(a)*w],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),shade=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=young||stage==='mature',green=[.23,.44,.17],wood=[.37,.30,.23],stem=[.30,.39,.18],tan=[.49,.36,.20];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
function tube(a,b,w,z,col,k=4){const v=unit(sub(b,a)),u=unit(cross(v,Math.abs(v[1])>.95?[1,0,0]:[0,1,0])),h=cross(v,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*T/k)),mul(h,Math.sin(t*T/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),z)),E=add(b,mul(o(i+1),z));tri(A,D,B,col);tri(B,D,E,col)}}
function leaf(p,a,len,w,col,shape='oval',rise=.25){const tip=add(p,rad(a,len,len*rise)),u=rad(a+Math.PI/2,1,0),steps=shape==='oak'?[6,8,12][L]:shape==='tooth'?[4,6,8][L]:[2,3,5][L];let m=p,old=[p,p];for(let k=1;k<=steps;k++){const t=k/steps,b=add(mix(p,tip,t),[0,.12*w*Math.sin(Math.PI*t),0]),f=(shape==='oak'&&k%2?.32:shape==='tooth'&&k%2?.72:1),q=k===steps?0:w*Math.sin(Math.PI*t)*f,edges=[add(b,mul(u,q)),add(b,mul(u,-q))];for(let z=0;z<2;z++){tri(m,old[z],edges[z],col);tri(m,edges[z],b,shade(col,z?.9:1))}m=b;old=edges}}
function berry(p,w,c){const A=add(p,[0,w,0]),B=add(p,[0,-w,0]);for(let k=0;k<6;k++){const u=add(p,rad(k*T/6,w,0)),v=add(p,rad((k+1)*T/6,w,0));tri(A,u,v,c);tri(B,v,u,shade(c,.85))}}
function flower(p,a,w,c,n=5,disc=[.89,.67,.14]){for(let k=0;k<n;k++){const q=a+k*T/n,b=add(p,rad(q,w*.55,w*.08)),tip=add(p,rad(q,w,w*.1)),u=rad(q+Math.PI/2,w*.28,0);tri(p,add(b,u),tip,c);tri(p,tip,sub(b,u),shade(c,.91))}berry(p,w*.14,disc)}
function lip(p,a,len,c){const b=add(p,rad(a,len*.55,len*.24));tube(p,b,len*.12,len*.15,c,4);leaf(b,a,len*.45,len*.18,c,'oval',.22);leaf(b,a,len*.46,len*.28,shade(c,1.1),'oval',-.30)}
function pinnate(p,a,len,col,pairs,tooth=false){const tip=add(p,rad(a,len,len*.2));tube(p,tip,.002,.0006,stem,3);for(let k=1;k<=pairs;k++){const b=mix(p,tip,k/(pairs+1));for(const z of [-1,1])leaf(b,a+z*1.05,len*.38,len*.10,col,tooth?'tooth':'oval',.15)}leaf(mix(p,tip,.82),a,len*.4,len*.11,col,tooth?'tooth':'oval')}
function shoot(root,a,H,W,n,style,fn){let last=root;for(let k=1;k<=n;k++){const t=k/n,p=add(root,rad(a,W*t**1.5,H*t));tube(last,p,.007*(1-.76*t),.005*(1-.76*t),style);fn(p,t,k);last=p}return last}
const n=Math.round([8,12,18][L]*(.55+.45*d));for(let i=0;i<n;i++){const a=i*2.39996+j(-.17,.17),root=rad(a,.008,.013),b=add(root,rad(a,j(.045,.075),.028));tube(root,b,.002,.001,stem,3);if(!dry)leaf(b,a,j(.11,.20),.012,shade([.43,.52,.38],j(.82,1.15)),'oval',j(.18,.48));else leaf(b,a,.07,.008,tan,'oval',.08)}const H=j(.62,.80)*(.72+.28*d),Nn=Math.round(6+5*d),a=j(0,T),root=[0,.012,0],top=shoot(root,a,H,.055,Nn,dry?tan:stem,(p,t,k)=>{if(t<.64&&!dry)leaf(p,a+k*2.4,.095*(1-.65*t),.012*(1-.55*t),shade([.42,.51,.38],j(.9,1.15)),'oval',.3);if(t>.50&&k%2===0){const az=a+k*2.4,b=add(p,rad(az,j(.08,.16),j(.075,.12)));tube(p,b,.0025,.0012,stem,4);const branches=Math.round(2+3*d);for(let z=0;z<branches;z++){const q=az+(z-(branches-1)/2)*.62,e=add(b,rad(q,j(.035,.075),j(.035,.07)));tube(b,e,.0014,.0007,stem,3);for(let t2=0;t2<Math.round(2+2*d);t2++){const u=q+(t2-1)*.95,tip=add(e,rad(u,.025,.026));tube(e,tip,.0008,.0004,stem,3);if(stage!=='leafy'){for(let h=0;h<[3,5,7][L];h++){const c=add(tip,rad(h*2.4,.009*Math.sqrt(r()),j(0,.007)));if(bloom)flower(c,u,.0035,[.83,.84,.62],6,[.67,.61,.27]);else berry(c,.0025,tan)}}}}}});if(stage!=='leafy')for(let k=0;k<Math.round(3+3*d);k++){const q=a+k*2.4,b=add(top,rad(q,.028,.024));tube(top,b,.001,.0005,stem,3);if(bloom)flower(b,q,.004,[.88,.87,.70],6);else berry(b,.003,tan)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-eriogonum-longifolium",
  "scientific": "Eriogonum longifolium",
  "common": "Longleaf Buckwheat",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERLO5",
  "morphology": "https://www.npsot.org/posts/native-plant/eriogonum-longifolium-var-longifolium/",
  "notes": "Regional var. longifolium reference: NPSOT 1–6 ft tall and 1–2 ft wide; Texas Wildbuds reports 3–6 ft. WFC primary page inaccessible during research, regional NPSOT and flora used. Exact broad palette taxon retained; no variety/nativity reassignment. Rosette leaves narrow and woolly-backed, stem leaves reduced, terminal tiny six-part pale green-white flowers. Clump division documented, no verified creeping spread; no colony overlay. Existing palette eligibility preserved; no independent county map verification. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature flowering",
    "fall": "Late season / fruit",
    "dry": "Dormant or dry"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Regional var. longifolium reference: NPSOT 1–6 ft tall and 1–2 ft wide; Texas Wildbuds reports 3–6 ft. WFC primary page inaccessible during research, regional NPSOT and flora used. Exact broad palette taxon retained; no variety/nativity reassignment. Rosette leaves narrow and woolly-backed, stem leaves reduced, terminal tiny six-part pale green-white flowers. Clump division documented, no verified creeping spread; no colony overlay.",
  "growthProfile": {
    "scientific": "Eriogonum longifolium",
    "habit": "Basal silvery-backed rosette with tall repeatedly forked flowering stem",
    "reference": {
      "height": [
        1,
        6
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/eriogonum-longifolium-var-longifolium/"
      ],
      [
        "Texas Wildbuds",
        "https://www.texaswildbuds.com/eriogonum-longifolium.html"
      ],
      [
        "Flora of North America",
        "https://efloras.org/florataxon.aspx?flora_id=1&taxon_id=250060374"
      ]
    ],
    "note": "Regional var. longifolium reference: NPSOT 1–6 ft tall and 1–2 ft wide; Texas Wildbuds reports 3–6 ft. WFC primary page inaccessible during research, regional NPSOT and flora used. Exact broad palette taxon retained; no variety/nativity reassignment. Rosette leaves narrow and woolly-backed, stem leaves reduced, terminal tiny six-part pale green-white flowers. Clump division documented, no verified creeping spread; no colony overlay. Existing palette dimensions retained; stock and timing are editable estimates, not observed rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 1070,
      "medium": 786,
      "low": 670
    },
    "young": {
      "high": 11330,
      "medium": 8166,
      "low": 5170
    },
    "mature": {
      "high": 11330,
      "medium": 8166,
      "low": 5170
    },
    "fall": {
      "high": 6218,
      "medium": 4494,
      "low": 2938
    },
    "dry": {
      "high": 6106,
      "medium": 4438,
      "low": 2910
    }
  },
  "tests": "Actual repository validators: 75 base, 150 development; shared profile pass; 0 errors/warnings.  Browser/visual review pending."
};
