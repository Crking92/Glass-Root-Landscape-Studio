export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.48:1,wood=dry?[.45,.32,.20]:[.31,.42,.22];
function leaf(o,az,len){let d=[Math.cos(az),.18+rnd()*.25,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],base=add(o,mul(d,len*.22));stem(o,base,.0008,wood);let co=fall?[.56,.54,.23]:[.29+rnd()*.12,.43+rnd()*.13,.25];let prev=null;for(let i=0;i<=L+3;i++){let t=i/(L+3),width=len*.48*Math.pow(Math.sin(Math.PI*t),.8)*(1.35-.65*t),mid=add(base,add(mul(d,len*t),[0,.008*Math.sin(Math.PI*t),0])),row=[add(mid,add(mul(side,width),[0,-width*.18,0])),mid,add(mid,add(mul(side,-width),[0,-width*.18,0]))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function bloom(o,az,fruit){let axis=unit([.3*Math.cos(az),1,.3*Math.sin(az)]);if(fruit){rings(o,axis,[[0,.001],[.001,.002],[.006,.002],[.007,.001]],10,[.48,.37,.21],5);return}let h=.026+rnd()*.021; rings(o,axis,[[0,.0008],[h*.7,.001],[h*.88,.003],[h,.009],[h+.002,.011,.12]],5*(L+1),[[.65,.72,.48],[.86,.83,.75],[.97,.93,.92],[1,.97,.96]],5);for(let j=0;j<5;j++){let a=j*T/5,base=add(o,mul(axis,h*.83)),tip=add(add(o,mul(axis,h+.004)),[.002*Math.cos(a),0,.002*Math.sin(a)]);stem(base,tip,.00022,[.94,.81,.48])}}
for(let i=0;i<dc(5+L*2,2);i++){let a=i*2.399+rnd()*.5,R=(.48+rnd()*.36)*scale,H=(.12+rnd()*.27)*scale,prev=[0,.008,0];const nodes=dc(8,4);for(let j=1;j<=nodes;j++){let t=j/nodes,az=a+.23*Math.sin(t*5+i),at=[R*t*Math.cos(az),.015+H*Math.sin(t*2.2)+.035*t,R*t*Math.sin(az)];stem(prev,at,.0035*scale*(1-t*.75),wood);prev=at;for(let k=0;k<2;k++){let dir=az+Math.PI/2+k*Math.PI+j*.22;if(!dry&&(!fall||rnd()>.4))leaf(at,dir,(.021+rnd()*.017)*scale*(k?.82:1));if(j>2&&j%2===0){let end=add(at,[.14*scale*Math.cos(dir),.045*scale,.14*scale*Math.sin(dir)]);stem(at,end,.0015*scale,wood);const lateralNodes=dc(L+1,1);for(let m=1;m<=lateralNodes;m++){let q=add(at,mul(sub(end,at),m/lateralNodes));if(!dry&&(!fall||rnd()>.5)){leaf(q,dir+1.2,.023*scale);leaf(q,dir-1.9,.019*scale)}if((stage==='mature'&&rnd()<.48)||(fall&&rnd()<.55)||(dry&&rnd()<.16))bloom(q,dir,stage!=='mature')}}}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata={
  "id": "tz-acleisanthes-obtusa",
  "scientific": "Acleisanthes obtusa",
  "common": "Berlandier's Trumpet",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACOB2",
  "morphology": [
    "Spreading or climbing deciduous perennial, opposite triangular-ovate leaves, pale nocturnal trumpet flowers: primary profile.",
    "Slender 25–55 mm perianth, 13–25 mm limb, five stamens, unequal leaf pairs and five-ribbed fruit: https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242415032"
  ],
  "notes": [
    "Unsupported sprawling form only; climbing requires scene support. Branch density, stage transitions and colors are artistic approximations. Fine hairs omitted; fruit simplified.",
    "Taprooted perennial (Flora of North America genus treatment), prostrate/spreading branched stems with optional climbing support (species treatment and Wildflower Center). Seed and root division propagation documented; division does not establish natural root suckering. No evidence of stolon/rhizome mats or rooting at nodes in checked sources. No continuous colony fill or automatic recruitment recommended. Deciduous foliage and white/light pink night-opening flowers; seasonal appearances illustrative, not a day/night simulator."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 44088,
      "medium": 24660,
      "low": 11984
    },
    "young": {
      "high": 44088,
      "medium": 24660,
      "low": 11984
    },
    "mature": {
      "high": 73568,
      "medium": 39450,
      "low": 16544
    },
    "fall": {
      "high": 31548,
      "medium": 18060,
      "low": 9524
    },
    "dry": {
      "high": 4248,
      "medium": 2700,
      "low": 1564
    }
  },
  "tests": "75 base and 150 developmental checks passed; 75 exact mature buffer comparisons passed; profile schema valid. Numerical connector validation, visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases number of trailing stems, stem nodes, laterals and opposite leaf pairs; preserves exact mature geometry at development=1. Existing unsupported sprawling mesh does not attach to trellises or trees; no autonomous colony expansion.",
  "growthProfile": {
    "scientific": "Acleisanthes obtusa",
    "habit": "Taprooted perennial herb with prostrate branched stems or climbing habit where supported",
    "reference": {
      "height": [
        0,
        2.5
      ],
      "spread": [
        0,
        2.5
      ],
      "foliage": null
    },
    "design": {
      "height": 6,
      "spread": 3,
      "initialHeight": 0.6,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ACOB2"
      ],
      [
        "Flora of North America species treatment",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242415032"
      ],
      [
        "Flora of North America genus treatment",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=100274"
      ],
      [
        "Central Texas Gardener nursery observation",
        "https://centraltexasgardener.org/2014/10/plants-design-to-fall-for/"
      ]
    ],
    "note": "Central Texas Gardener reports the Wrights' observed upper height and spread about 2.5 ft; zeros indicate unknown lower bounds, not a species-wide range. Wildflower Center gives stems up to about 6 ft long, not six feet of unsupported height. Preserve existing 6 x 3 ft editable design target for compatibility, interpreting 6 ft as possible supported vine extent; unsupported plant may be much lower and current renderer does not attach it to supports. Installation stock and three-year timing estimates. Existing native eligibility unchanged. BONAP map located at https://bonap.net/Napa/TaxonMaps/Genus/County/Acleisanthes ; county colors not independently verified."
  }
};
