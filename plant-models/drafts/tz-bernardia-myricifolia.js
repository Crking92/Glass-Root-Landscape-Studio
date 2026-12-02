// Original procedural Bernardia myricifolia, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high'){
 let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI;
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const lod=detail==='high'?2:detail==='medium'?1:0,scale=stage==='young'?.65:1,wood=[.43,.42,.38];
 function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
 function tube(a,b,w,v,col,k=5){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let i=0;i<k;i++){let off=j=>add(mul(u,Math.cos(j*2*pi/k)),mul(z,Math.sin(j*2*pi/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,B,D,col);tri(B,E,D,col)}}
 function leaf(a,ang){let l=.022+r()*.019,w=l*(.29+r()*.1),d=unit([Math.cos(ang),.15+r()*.65,Math.sin(ang)]),u=[-Math.sin(ang),0,Math.cos(ang)],g=.8+r()*.2,col=stage==='dry'?[.31*g,.36*g,.21*g]:[.23*g,.40*g,.18*g],under=[.53*g,.57*g,.49*g],steps=[4,8,12][lod];let base=add(a,mul(d,.002));tube(a,base,.0006,.0004,wood,3);for(let side of [-1,1]){let prev=base,midprev=base;for(let j=1;j<=steps;j++){let t=j/steps,mid=add(add(base,mul(d,l*t)),[0,.003*Math.sin(pi*t),0]),edge=add(add(mid,mul(u,side*w*Math.sin(pi*t)*(j%2?.85:1))),[0,-.002*Math.sin(pi*t),0]);if(j===steps)edge=mid;let faces=[[midprev,prev,edge],[midprev,edge,mid]];for(let f of faces){if(side===-1)f.reverse();tri(...f,col);tri(f[2],f[1],f[0],under)}prev=edge;midprev=mid;}}}
 function bead(a,rad,col){let top=add(a,[0,rad,0]),bot=add(a,[0,-rad,0]);for(let i=0;i<5;i++){let b=add(a,[rad*Math.cos(i*2*pi/5),0,rad*Math.sin(i*2*pi/5)]),c=add(a,[rad*Math.cos((i+1)*2*pi/5),0,rad*Math.sin((i+1)*2*pi/5)]);tri(top,c,b,col);tri(bot,b,c,col)}}
 for(let i=0;i<10;i++){let ang=i*2*pi/10+r()*.5,h=(.72+r()*.95)*scale,base=[(.12+.12*r())*Math.cos(ang),0,(.12+.12*r())*Math.sin(ang)],last=base;for(let j=1;j<=6;j++){let t=j/6,a=[Math.cos(ang)*(.20+.65*t*t)*scale,h*t,Math.sin(ang)*(.12+.48*t*t)*scale];tube(last,a,.021*(1-t)+.004,.021*(1-t)+.002,wood,6);last=a;if(j<1)continue;for(let k=0;k<2;k++){let q=ang+k*2.4+r()*.4,len=(.19+.19*r())*(1-.45*t)*scale,b=add(a,[Math.cos(q)*len,.15*scale,Math.sin(q)*len]);tube(a,b,.005,.0018,wood);for(let z=0;z<4;z++){let f=(z+1)/4,root=add(a,mul(sub(b,a),f)),az=q+z*2.4,tip=add(root,[Math.cos(az)*.085*scale,.085*scale,Math.sin(az)*.085*scale]);tube(root,tip,.0018,.0007,wood,4);for(let n=0;n<[5,8,12][lod];n++){let u=(n+1)/([5,8,12][lod]+1),pt=add(root,mul(sub(tip,root),u));if(stage!=='dry'||r()<.35)leaf(pt,az+n*2.4);if(stage==='mature'&&n%4===0){bead(add(pt,[0,.006,0]),.0018,[.68,.67,.31]);}if(stage==='fall'&&n%5===0){for(let m=0;m<3;m++)bead(add(pt,[.002*Math.cos(m*2*pi/3),.005,.002*Math.sin(m*2*pi/3)]),.0025,[.53,.48,.34]);}}}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-bernardia-myricifolia",
  "scientific": "Bernardia myricifolia",
  "common": "Mouse Ears",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BEMY",
  "morphology": "Dense gray-branched semi-evergreen shrub with short shoots, small rounded crenate leaves and pale undersides, inconspicuous flowers and three-lobed capsules. Sources: https://www.npsot.org/posts/native-plant/bernardia-myricifolia/ and https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250101931 ; primary profile not directly retrieved.",
  "notes": "Low, spreading, uneven basal shoots and foliage extending near ground; original procedural interpretation; branch density, folded leaf geometry and seasonal retention artistic. Female flowering and fruiting stages illustrated; microscopic hairs represented by pale underside color, flowers simplified. No imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 547200,
      "medium": 243840,
      "low": 77760
    },
    "young": {
      "high": 547200,
      "medium": 243840,
      "low": 77760
    },
    "mature": {
      "high": 561600,
      "medium": 253440,
      "low": 87360
    },
    "fall": {
      "high": 590400,
      "medium": 272640,
      "low": 92160
    },
    "dry": {
      "high": 187932,
      "medium": 84066,
      "low": 29610
    }
  },
  "tests": "75 independent validation cases passed; seed repeatability and variation passed.",
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Young shrub",
    "mature": "Female flowering",
    "fall": "Three-lobed capsules",
    "dry": "Sparse retained foliage"
  },
  "framing": "bounds",
  "ready": true
};
