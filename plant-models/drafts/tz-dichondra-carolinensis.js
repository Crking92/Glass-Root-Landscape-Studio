// Original procedural Carolina ponyfoot, MIT, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',dry=stage==='dry',scale=stage==='young'?.55:r(.85,1.15);
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function tube(a,b,ra,rb,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++){tri(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),col);tri(at(a,ra,j),at(b,rb,j+1),at(b,rb,j),col)}}
const green=[.31,.46,.22];
function leaf(node,a){const L=r(.012,.026),h=r(.018,.065)*scale,b=add(node,rad(a,r(.003,.014),h)),u=rad(a,1,r(-.18,.18)),v=rad(a+Math.PI/2,1,0),center=add(b,mul(u,L*.32)),col=dry?[.43,.44,.25]:[r(.23,.35),r(.43,.58),r(.18,.28)],k=hi?24:md?16:10; tube(node,b,.0008,.00045,green,4);let ring=[];for(let j=0;j<k;j++){const t=j*2*Math.PI/k,x=Math.sin(t)*L*.65,y=L*(.50*Math.cos(t)+.20*Math.pow(Math.max(0,-Math.cos(t)),8));ring.push(add(center,add(mul(u,y),add(mul(v,x),[0,-.002*Math.abs(Math.sin(t)),0]))))}for(let j=0;j<k;j++){tri(center,ring[j],ring[(j+1)%k],col);tri(center,ring[(j+1)%k],ring[j],col)}if(hi)for(const j of [0,4,8,16,20])tube(b,ring[j],.00019,.00008,[.39,.55,.28],3)}
function flower(node,a){const b=add(node,rad(a,.004,.008));tube(node,b,.0004,.0003,green,3);for(let j=0;j<5;j++){const t=j*2*Math.PI/5,u=rad(t,.0018,.0005),v=rad(t+Math.PI/2,.0008,0);tri(b,add(add(b,u),v),sub(add(b,u),v),[.77,.79,.51])}}
const count=Math.max(3,Math.round((hi?24:md?16:10)*(.20+.80*development))),nodes=Math.max(3,Math.round((hi?12:md?9:7)*(.42+.58*development)));
for(let i=0;i<count;i++){const a=i*2.399+r(-.2,.2),R=r(.13,.29)*scale;let prev=[0,.003,0];for(let j=1;j<=nodes;j++){const t=j/nodes,phi=a+.22*Math.sin(t*5+i),q=rad(phi,R*t,.003+.002*Math.sin(t*9));tube(prev,q,.0011,.0007,green,4);prev=q;if(!dry||rnd()<.55)leaf(q,phi+(j%2?1:-1)*1.4);if(j%3===0&&(development>=.5||j>=nodes*.5)){const e=add(q,rad(phi+1.1,.035*scale,.001));tube(q,e,.0008,.0005,green,4);if(!dry||rnd()<.55)leaf(e,phi+2.2)}if(stage==='mature'&&rnd()<.10)flower(q,phi)}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata = {
  "id": "tz-dichondra-carolinensis",
  "scientific": "Dichondra carolinensis",
  "common": "Carolina Ponyfoot",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DICA3",
  "morphology": "Prostrate creeping stems, alternate reniform leaves on petioles, inconspicuous axillary five-lobed flowers.",
  "notes": "Original stylized patch; leaf overlap, runner spread and seasonal retention illustrative; flowers simplified.",
  "triangleCounts": {
    "leafy": {
      "high": 36096,
      "medium": 9216,
      "low": 3240
    },
    "young": {
      "high": 36096,
      "medium": 9216,
      "low": 3240
    },
    "mature": {
      "high": 36360,
      "medium": 9304,
      "low": 3284
    },
    "fall": {
      "high": 36096,
      "medium": 9216,
      "low": 3240
    },
    "dry": {
      "high": 21046,
      "medium": 5856,
      "low": 2008
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy mat",
    "young": "Young patch",
    "mature": "Mature patch",
    "fall": "Fall foliage",
    "dry": "Reduced foliage"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds radial creeping runners, leaf-bearing nodes and lateral runner branches, retaining the mature mat and tiny axillary flowers. Patch expansion is illustrative, not a measured spread rate.",
  "growthProfile": {
    "scientific": "Dichondra carolinensis",
    "habit": "Low creeping perennial mat, runners rooting at nodes, kidney-shaped leaves",
    "reference": {
      "height": [
        0,
        0.16666666666666666
      ],
      "spread": null,
      "foliage": [
        0,
        0.16666666666666666
      ]
    },
    "design": {
      "height": 0.16666666666666666,
      "spread": 2,
      "initialHeight": 0.08333333333333333,
      "initialSpread": 0.35,
      "heightYears": 1,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=DICA3"
      ],
      [
        "Wildflower Center herbarium (Bexar County specimen)",
        "https://www.wildflower.org/herbaria/show.php?id=768"
      ]
    ],
    "note": "Wildflower Center reports plants up to 2 inches tall and creeping stems up to about 1 ft long; local herbarium specimen reaches 5 cm. No bounded colony spread is documented, so spread reference remains null. 2-ft design patch is a chosen coverage allowance, not biological maximum. Installation and timing are editable estimates; rooting, competition and self-seeding are not physically simulated."
  }
};
