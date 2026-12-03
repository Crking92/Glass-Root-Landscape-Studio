// Original MIT procedural geometry, Y-up meters.
import {mesh} from "../mesh-toolkit.mjs";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const m=mesh(seed),{random:r,add,sub,mul,tri,tube,leaf,berry}=m,q=detail==='high'?3:detail==='medium'?2:1,a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),n=(lo,hi)=>Math.round(lo+(hi-lo)*a),T=Math.PI*2;
 const pol=(z,y,rad)=>[Math.cos(z)*rad,y,Math.sin(z)*rad],dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',shade=(c,f)=>c.map(v=>Math.min(1,v*f));
 function ribbon(p,z,L,angle,W,c,bend,k=q+3){let prev=null;for(let j=0;j<=k;j++){let t=j/k,mid=add(p,pol(z,L*(Math.sin(angle)*t-bend*t*t),L*Math.cos(angle)*t)),w=W*(.38+.62*Math.sin(Math.PI*t))*(1-t*.99),l=add(mid,pol(z+Math.PI/2,-w*.25,w)),h=add(mid,pol(z-Math.PI/2,-w*.25,w));if(prev){tri(prev[0],prev[1],mid,c);tri(prev[0],mid,l,c);tri(prev[1],prev[2],h,shade(c,.83));tri(prev[1],h,mid,shade(c,.83));}prev=[l,mid,h];}}

const crowns=n(1,3),count=n(32,90+q*40);
for(let i=0;i<crowns;i++){let root=pol(i*2.4,.008,i*.13*a),s=i?.62:1;
 for(let j=0;j<count;j++){let z=j*2.39996+r()*.22,t=(j+.5)/count,angle=.25+1.10*t,L=(.47+r()*.47)*s,c=shade(j%13===0?[.53,.46,.27]:[.27,.43,.30],.8+r()*.33);ribbon(root,z,L,angle,.0027*s,c,.23+.15*(1-t),q+5);}
 if(stage!=='leafy'){let z=i*2.4+r(),H=(.34+r()*.13)*s,start=add(root,pol(z,.08,.025)),end=add(root,pol(z,H,.10));tube(start,end,.006*s,.002*s,[.40,.47,.27],5);
 for(let j=0;j<n(7,12+q*3);j++){let t=(j+1)/(n(7,12+q*3)+1),p=add(start,mul(sub(end,start),.42+.58*t)),k=j*2.4,tip=add(p,pol(k,.023*s,.055*s*Math.sin(Math.PI*t)));tube(p,tip,.0012,.0004,[.51,.50,.31],3);for(let f=0;f<3+q*2;f++){let v=add(tip,pol(f*2.4,.007*(f%2),.008*s));if(bloom)berry(v,.0035*s,[.90,.88,.72],4);else for(let h=0;h<3;h++)berry(add(v,pol(h*T/3,0,.002*s)),.0024*s,fall?[.64,.57,.36]:[.52,.45,.30],4);}}}}

return m.finish();
}

export const metadata={
  "id": "tz-nolina-texana",
  "scientific": "Nolina texana",
  "common": "Texas Sacahuista",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=NOTE",
  "morphology": "Dense evergreen fountain of wiry arching leaves; short cream panicles nested among the leaves.",
  "notes": "Wildflower Center documents basal offshoots; model local crown clumping, not a spreading mat. Source height 1.5–2.5 ft vs palette 3.5 ft; recommend lower target review. Leaves may reach 4 ft in length, not vertical height. Seasonal states illustrative; tiny reproductive organs are simplified. No nativity changes or imported images.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seedheads",
    "dry": "Dry / winter"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds independent shoots, leaves and reproductive branch counts as development increases; local clump density distinct from landscape colony fill.",
  "growthProfile": {
    "scientific": "Nolina texana",
    "habit": "Dense evergreen fountain of wiry arching leaves; short cream panicles nested among the leaves.",
    "reference": {
      "height": [
        1.5,
        2.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 4,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 7,
      "spreadYears": 9
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=note"
      ],
      [
        "Flora of North America",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242101806"
      ]
    ],
    "note": "Wildflower Center documents basal offshoots; model local crown clumping, not a spreading mat. Source height 1.5–2.5 ft vs palette 3.5 ft; recommend lower target review. Leaves may reach 4 ft in length, not vertical height. Current palette targets retained; installation and timing are estimates, not measured rates. Unknown ranges null."
  },
  "triangleCounts": {
    "leafy": {
      "high": 20160,
      "medium": 14280,
      "low": 9360
    },
    "young": {
      "high": 25104,
      "medium": 17658,
      "low": 11460
    },
    "mature": {
      "high": 25104,
      "medium": 17658,
      "low": 11460
    },
    "fall": {
      "high": 34176,
      "medium": 23706,
      "low": 15060
    },
    "dry": {
      "high": 34176,
      "medium": 23706,
      "low": 15060
    }
  },
  "ready": true,
  "tests": "Repository mesh/development functions executed: 75 base, 150 developmental; strict profile true; 0 warnings; . Browser review pending."
};
