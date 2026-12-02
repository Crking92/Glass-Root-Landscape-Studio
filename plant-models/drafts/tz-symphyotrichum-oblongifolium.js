export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296), P=[],N=[],C=[];
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
const lod={high:0,medium:1,low:2}[detail]??0, sides=[6,5,4][lod], dry=stage==='dry', bloom=stage==='fall'||stage==='mature', young=stage==='young';
function tube(a,b,w,v,col){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),q=cross(d,u);for(let i=0;i<sides;i++){const ring=t=>add(mul(u,Math.cos(t)),mul(q,Math.sin(t)));let x=ring(i*6.283185/sides),y=ring((i+1)*6.283185/sides);let A=add(a,mul(x,w)),B=add(a,mul(y,w)),D=add(b,mul(x,v)),E=add(b,mul(y,v));tri(A,B,E,col);tri(A,E,D,col)}}
function blade(a,d,len,w,col){let u=unit(cross(d,[0,1,0]));if(Math.hypot(...u)<.1)u=[1,0,0];const m=add(a,mul(d,len*.48)),tip=add(a,mul(d,len)),ridge=add(m,[0,w*.18,0]),l=add(m,mul(u,w)),rr=add(m,mul(u,-w));for(const t of [[a,l,ridge],[l,tip,ridge],[tip,rr,ridge],[rr,a,ridge]]){tri(...t,col);tri(t[2],t[1],t[0],mul(col,.82))}}
function head(a){const radius=.009+r()*.004, rays=[30,22,14][lod], col=[.48+r()*.15,.32+r()*.10,.76+r()*.15];const disc=dry?[.36,.25,.13]:[.94,.65,.10];for(let j=0;j<rays;j++){let t=j*6.283185/rays, d=[Math.cos(t),0,Math.sin(t)],u=[-d[2],0,d[0]],base=add(a,mul(d,radius*.55)),mid=add(a,mul(d,radius*1.55)),tip=add(add(a,mul(d,radius*2.3)),[0,-.003,0]);if(!dry){let l=add(mid,mul(u,.002)),rr=add(mid,mul(u,-.002));tri(base,l,tip,col);tri(base,tip,rr,col);tri(tip,l,base,col);tri(rr,tip,base,col)}let b=add(a,mul(d,radius)),c=add(a,mul([Math.cos(t+6.283185/rays),0,Math.sin(t+6.283185/rays)],radius));tri(add(a,[0,.004,0]),c,b,disc);if(lod===0&&!dry){let k=add(a,mul(d,radius*.68));tube(k,add(k,[0,.004,0]),.001,.001,disc)}}}
const count=Math.max(3,Math.round([35,25,17][lod]*(.22+.78*development))),nodes=Math.max(3,Math.round(3+3*development)),leafSites=Math.max(2,Math.round(2+development)), scale=young?.68:1, stem=dry?[.43,.32,.19]:[.28,.36,.18];
for(let i=0;i<count;i++){let t=i*2.39996+r()*.4,rad=.12+.30*Math.sqrt(r()),h=(.53-.32*rad+r()*.12)*scale, a=[(r()-.5)*.10,0,(r()-.5)*.10], end=[Math.cos(t)*rad*scale,h,Math.sin(t)*rad*scale];let prev=a;for(let j=1;j<=nodes;j++){let f=j/nodes,b=[a[0]+(end[0]-a[0])*f*f,h*f,a[2]+(end[2]-a[2])*f*f];tube(prev,b,.0035*(1-f*.65),.002*(1-f*.6),stem);if(!dry){let ang=t+j*2.4;blade(b,unit([Math.cos(ang),.35,Math.sin(ang)]),(.045-.022*f)*scale,.0045*(1-f*.4),[.24+r()*.08,.39+r()*.12,.17+r()*.06])}if(j>=Math.ceil(nodes/2)){let ang=t+j*1.9,tip=add(b,[Math.cos(ang)*.095*scale,.075*scale,Math.sin(ang)*.095*scale]);tube(b,tip,.0018,.0008,stem);if(!dry)for(let k=1;k<=leafSites;k++){let p=add(b,mul(sub(tip,b),k/(leafSites+1)));blade(p,unit([Math.cos(ang+k*2),.25,Math.sin(ang+k*2)]),.026*scale,.003,[.25,.43,.19])}if(bloom||dry)head(tip)}prev=b}if(bloom||dry)head(end)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}}

export const metadata = {
  "id": "tz-symphyotrichum-oblongifolium",
  "scientific": "Symphyotrichum oblongifolium",
  "common": "Aromatic Aster",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SYOB",
  "morphology": "Basally branched perennial with narrow foliage, purple ray florets and yellow disc florets; autumn flowering.",
  "notes": "Original artistic approximation of mound architecture, leaf geometry and disc florets; dry heads simplified; young stage vegetative; LOD reduces ray count.",
  "triangleCounts": {
    "leafy": {
      "high": 9240,
      "medium": 6100,
      "low": 3808
    },
    "young": {
      "high": 9240,
      "medium": 6100,
      "low": 3808
    },
    "mature": {
      "high": 98490,
      "medium": 19850,
      "low": 9758
    },
    "fall": {
      "high": 98490,
      "medium": 19850,
      "low": 9758
    },
    "dry": {
      "high": 9450,
      "medium": 5250,
      "low": 2550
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
    "young": "Young vegetative",
    "mature": "Flowering",
    "fall": "Autumn flowering",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal stems, stem nodes, lateral branches and narrow leaf sites; terminal flowering heads remain tied to seasonal state.",
  "growthProfile": {
    "scientific": "Symphyotrichum oblongifolium",
    "habit": "Basally branched, dense mounding perennial with narrow foliage and numerous terminal flower heads",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.65,
      "spread": 2.5,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SYOB"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/symphyotrichum-oblongifolium/"
      ]
    ],
    "note": "Wildflower Center describes stems usually below 20 inches; NC State gives 1–3 ft height and spread. Chosen height follows usual Wildflower Center stature. Spread target, installation sizes and timing are editable estimates, not measured growth; colony recruitment and stolon expansion not dynamically simulated."
  }
};
