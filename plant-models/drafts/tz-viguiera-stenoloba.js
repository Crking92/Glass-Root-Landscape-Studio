// MIT original procedural geometry. Research candidate only; not publisher eligible.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=Math.PI*2;
 let state=seed>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*rand();
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.min(1,Math.max(0,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=4){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),v)),E=add(b,mul(o(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 const dry=stage==='dry',fall=stage==='fall',green=dry?[.29,.32,.19]:fall?[.29,.40,.17]:[.15,.31,.12],wood=[.37,.29,.20],twig=[.27,.37,.16];
 function strip(a,b,w,col){const dir=unit(sub(b,a)),v=unit(cross(dir,[0,1,0])),u=Math.hypot(...v)<.5?[1,0,0]:v,m=add(mul(add(a,b),.5),[0,.001,0]);tri(a,add(m,mul(u,w)),b,col);tri(a,b,sub(m,mul(u,w)),tone(col,.87));}
 function leaf(a,az){const len=j(.025,.06),v=rad(az,1,j(.12,.48)),tip=add(a,mul(v,len)),col=tone(green,j(.77,1.27)),w=j(.0013,.0028)*(L===0?1.7:1);strip(a,tip,w,col);
 // Simple and deeply divided narrow leaves; lobes diverge from the central blade.
 const pairs=rand()<.24?0:(L===0?1:L===1?2:2+Math.floor(rand()*3));
 for(let k=0;k<pairs;k++){const t=.22+.52*k/Math.max(1,pairs-1),root=add(a,mul(v,len*t));for(const side of [-1,1]){const q=az+side*j(.6,1.0);strip(root,add(root,rad(q,len*j(.30,.52),len*.10)),w*.75,col);}}
 }
 function head(a,az,fruit){const top=add(a,rad(az,j(.003,.012),j(.024,.052))),center=add(top,[0,.002,0]);tube(a,top,.0013,.00065,twig,3);
 const disc=fruit?[.39,.28,.12]:[.83,.49,.055];for(let k=0;k<10;k++){const A=add(top,rad(k*tau/10,.0043,0)),B=add(top,rad((k+1)*tau/10,.0043,0));tri(A,B,center,disc);tri(A,top,B,green);}
 if(fruit)return;const rays=13+Math.floor(rand()*6);
 for(let k=0;k<rays;k++){const q=az+k*tau/rays,base=add(center,rad(q,.004,0)),mid=add(center,rad(q,.010,.001)),tip=add(center,rad(q,.014,j(-.001,.001))),u=rad(q+Math.PI/2,.0016,0),col=tone([.99,.72,.035],j(.89,1.04));tri(base,add(mid,u),tip,col);tri(base,tip,sub(mid,u),col);}
 }
 const count=Math.round([13,25,42][L]*(.32+.68*d)),nodes=Math.round(4+4*d);
 for(let i=0;i<count;i++){
 const a=i*2.399963+j(-.2,.2),radius=j(.21,.40)*(.62+.38*d),height=j(.27,.52)*(.72+.28*d),root=rad(a,j(.007,.035),.004);let last=root;
 for(let k=1;k<=nodes;k++){const t=k/nodes,az=a+j(-.12,.12),p=rad(az,radius*t,.01+height*Math.sin(t*1.36));tube(last,p,.0034*(1-.76*t),.0026*(1-.76*t),k<3?wood:twig,4);
 if(!dry||rand()<.33){leaf(p,az+(k%2?1.1:-1.1));if(rand()<.65)leaf(p,az+(k%2?-1.1:1.1));}
 if(k>=2&&k<nodes&&rand()<.37+.45*d){const q=az+(i%2?.95:-.95),tip=add(p,rad(q,j(.035,.085),j(.025,.075)));tube(p,tip,.0015,.00055,twig,3);for(let m=1;m<=2+Math.round(2*d);m++){const x=add(p,mul(sub(tip,p),m/(2+Math.round(2*d))));if(!dry||rand()<.33){leaf(x,q+1);leaf(x,q-1);}}if(stage!=='leafy'&&rand()<(dry?.12:stage==='young'?.15:fall?.48:.7))head(tip,q,dry||fall&&rand()<.32);}
 if(k===nodes&&stage!=='leafy'&&rand()<(dry?.30:stage==='young'?.35:.94))head(p,az,dry||fall&&rand()<.35);
 last=p;}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-viguiera-stenoloba",
  "scientific": "Viguiera stenoloba",
  "common": "Skeleton-leaf Goldeneye (supplemental; outside target region)",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VIST",
  "morphology": "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250067814",
  "notes": "Rounded branching shrub, mixed simple linear and deeply dissected leaves with narrow lobes, individually stalked yellow radiate heads. Reduced LOD enlarges blades slightly; disk florets, hairs and fruits simplified. Dry state is illustrative, not obligatory seasonal dieback. Owner-authorized supplemental visualization only; explicitly excluded from regional native recommendations. Rounded woody shrub, seed recruitment documented by NPSOT; no evidence of a creeping mat, so no colony layer or automatic recruitment. Persistent foliage with illustrative drought or cold stress. Kew accepts Sidneya tenuifolia; preserve existing exact palette taxon and ID. TDA 4 TAC 19.300(a) two-page list checked 2026-12-02; no matching taxon or synonym found. Not a comprehensive local invasion assessment. https://texasagriculture.gov/Regulatory-Programs/Plant-Quality/Noxious-and-Invasive-Plants https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77115790-1",
  "stageLabels": {
    "leafy": "Fine green foliage",
    "young": "Early flowering",
    "mature": "Full flowering",
    "fall": "Flowers and spent heads",
    "dry": "Cold or drought stress"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Basal stem numbers, nodes, secondary branching and leaf counts vary with development; season remains independent.",
  "growthProfile": {
    "scientific": "Viguiera stenoloba",
    "habit": "Rounded fine-leaved branched perennial shrub",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        2,
        4
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 3,
      "initialHeight": 0.5,
      "initialSpread": 0.75,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=VIST"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/viguiera-stenoloba/"
      ],
      [
        "Flora of North America",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250067814"
      ],
      [
        "City of Austin",
        "https://www.austintexas.gov/watershed-protection/plant-guide/skeletonleaf-goldeneye"
      ]
    ],
    "note": "Height and spread reference from NPSOT; Austin lists a larger 4–6 ft spread. The design target matches existing 3 ft concept palette dimensions; installation size and growth years are estimates. County nativity remains unverified. BONAP county map linked by NPSOT: https://bonap.net/TDC/Image/Map?taxonType=Species&taxonId=4764&locationType=County&mapType=Normal ; county colors not independently verified, owner excludes taxon regardless."
  },
  "ready": true,
  "eligibility": "Owner specifically authorized supplemental reconstruction on 2026-12-02; keep outside target-region list and no native ecology credit. TDA list screened, wider risk unverified; no other species exception.",
  "triangleCounts": {
    "leafy": {
      "high": 28460,
      "medium": 12718,
      "low": 4636
    },
    "young": {
      "high": 31714,
      "medium": 14056,
      "low": 5366
    },
    "mature": {
      "high": 38570,
      "medium": 19004,
      "low": 7888
    },
    "fall": {
      "high": 35246,
      "medium": 16804,
      "low": 7046
    },
    "dry": {
      "high": 13066,
      "medium": 6258,
      "low": 2732
    }
  },
  "tests": "75 base and 150 developmental cases passed with repository validators in connector evaluator. Published as supplemental prototype; visual and browser review pending."
};
