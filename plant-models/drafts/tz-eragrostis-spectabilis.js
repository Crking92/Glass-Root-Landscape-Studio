// Original procedural mesh, MIT. Folded blade and tube primitives adapted from Cherokee sedge.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[];
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=n.map(v=>v/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,r,col){let d=sub(b,a),m=Math.hypot(...d);if(m<1e-8)return;let u=cross(d,[0,0,1]);if(Math.hypot(...u)<1e-8)u=cross(d,[1,0,0]);let l=Math.hypot(...u);u=u.map(v=>v/l);let v=cross(d,u).map(x=>x/m);let ring=(p,k)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*2*Math.PI/3)+v[i]*Math.sin(k*2*Math.PI/3)));for(let k=0;k<3;k++)quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col);}
const [baseCount,steps,baseCulms,baseBranches,grains]={high:[54,9,12,9,5],medium:[32,6,8,7,4],low:[18,4,5,5,3]}[detail];
const count=dc(baseCount,5),culms=dc(baseCulms,1),branches=dc(baseBranches,2);
const dry=stage==='dry',young=stage==='young',fall=stage==='fall';
for(let i=0;i<count;i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),r=.012+.045*rnd(),h=.12+.13*rnd(),reach=.12+.22*rnd(),w=.002+.003*rnd(),v=rnd(),col=dry?[.55,.43,.25]:fall?[.35+.15*v,.39,.15]:[.13+.08*v,.32+.15*v,.10];let prev;
for(let j=0;j<=steps;j++){let t=j/steps,x=dx*(r+reach*t*t),z=dz*(r+reach*t*t),y=h*(2.4*t-1.65*t*t),b=w*(.5+.5*Math.sin(Math.PI*t))*(1-.98*t*t),row=[[x-dz*b,y,z+dx*b],[x,y+b*.35,z],[x+dz*b,y,z-dx*b]];if(prev)for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],col.map(v=>v*.87));}prev=row;}}
if(stage!=='leafy')for(let i=0;i<culms;i++){let a=rnd()*6.283,dx=Math.cos(a),dz=Math.sin(a),h=(.38+.22*rnd())*(young?.78:1),reach=.035+.12*rnd(),stem=dry||fall?[.48,.37,.22]:[.31,.43,.18],at=t=>[dx*(.025+reach*t*t),h*t,dz*(.025+reach*t*t)];
for(let j=0;j<steps;j++)tube(at(j/steps),at((j+1)/steps),.0011,stem);
for(let k=0;k<branches;k++){let t=.53+.42*k/branches,p=at(t),ang=a+k*2.399+rnd()*.35,len=(.055+.09*rnd())*(1-.65*k/branches)*(young?.55:1),tip=[p[0]+Math.cos(ang)*len,p[1]+len*.52,p[2]+Math.sin(ang)*len];tube(p,tip,.00055,stem);
for(let j=0;j<grains;j++){let q=mix(p,tip,.28+.72*(j+1)/grains),b=ang+(j%2?1:-1)*.95,L=.018+.023*rnd(),end=[q[0]+Math.cos(b)*L,q[1]+L*.65,q[2]+Math.sin(b)*L];tube(q,end,.00038,stem);let v=rnd(),col=dry?[.55,.43,.30]:fall?[.43,.24,.24]:young?[.34,.39,.23]:[.38+.20*v,.13+.10*v,.32+.15*v];let x=end[0],y=end[1],z=end[2],w=.0014,top=[x,y+.004,z],bot=[x,y-.004,z],ring=[[x+w,y,z],[x,y,z+w],[x-w,y,z],[x,y,z-w]];for(let n=0;n<4;n++){tri(top,ring[n],ring[(n+1)%4],col);tri(bot,ring[(n+1)%4],ring[n],col);}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-eragrostis-spectabilis",
  "scientific": "Eragrostis spectabilis",
  "common": "Purple Lovegrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERSP",
  "morphology": "Low tuft of narrow arching blades, erect culms with diffuse branching purple panicles and small awnless spikelets.",
  "notes": "Wildflower Center listing verified; detailed species description not retrieved. Branch counts, spikelet diamonds, colors and retained dry panicles are artistic approximations; no imported assets. Static topology counts recorded; runtime verification pending. Short rhizomes and seed recruitment documented by Missouri Extension and Mt. Cuba Center. Slowly forms wider tufts; fall foliage bronze and dry panicles illustrative. Recommend an upright fine-grass colony layer only with exact ID and bounded area, not a flat leaf sheet. Suggested estimated extra fill fractions installation/Y1/Y3/Y5/Y10/mature 0/.10/.35/.65/.9/1; coordinator owns implementation. No automatic recruitment in this mesh.",
  "triangleCounts": {
    "leafy": {
      "high": 3888,
      "medium": 1536,
      "low": 576
    },
    "young": {
      "high": 12744,
      "medium": 5296,
      "low": 1896
    },
    "mature": {
      "high": 12744,
      "medium": 5296,
      "low": 1896
    },
    "fall": {
      "high": 12744,
      "medium": 5296,
      "low": 1896
    },
    "dry": {
      "high": 12744,
      "medium": 5296,
      "low": 1896
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Green tuft",
    "young": "Emerging panicles",
    "mature": "Purple panicle cloud",
    "fall": "Ripening panicles",
    "dry": "Dry standing remnants"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing leaf tillers, flowering culms, panicle branch counts independently of scale; no colony overlay in mesh.",
  "growthProfile": {
    "scientific": "Eragrostis spectabilis",
    "habit": "Warm-season tufted grass spreading slowly by short rhizomes, with diffuse purple panicles",
    "reference": {
      "height": [
        0,
        2
      ],
      "spread": [
        0,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "Mt. Cuba Center",
        "https://mtcubacenter.org/plants/purple-lovegrass/"
      ],
      [
        "University of Missouri WeedID",
        "https://weedid.missouri.edu/weedinfo.cfm?weed_id=111"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/eragrostis-spectabilis/common-name/purple-lovegrass/"
      ]
    ],
    "note": "Mt. Cuba reports flowering height to 24 inches and eventual width about 3 ft; lower bounds unknown. Existing 1.5 x 2.5 ft target retained. Stock and timing estimated. Regional eligibility unchanged; BONAP county map not rechecked."
  },
  "growthArchitecture": true
};
