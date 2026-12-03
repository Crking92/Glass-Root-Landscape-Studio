// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":1.5,"w":1.5,"type":"pack"};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,pack=cfg.type==='pack',pen=cfg.type==='pen',phys=cfg.type==='phys',plu=cfg.type==='plu',stem=dry?[.51,.38,.23]:phys?[.38,.24,.26]:[.33,.47,.23],green=dry&&!pack?[.44,.36,.23]:[.21,.43,.23],repro=bloom||fall||dry;
 function rosette(o,n,size){for(let k=0;k<n;k++){let a=k*2.39996+j(-.16,.16),p=add(o,rad(a,size*.36,.012));tube(o,p,.0018,.0013,stem,3);leaf(p,a,size*.64,size*.33,.16,tone(green,j(.82,1.19)),true);}}
 function tubular(o,a,size){const col=pen?[.83,.74,.91]:[.75,.39,.69],axis=rad(a,1,.25),side=rad(a+Math.PI/2,1,0),up=unit(cross(side,axis)),base=o,m=add(o,mul(axis,size*.62)),tip=add(o,mul(axis,size));for(let k=0;k<8;k++){let angle=k*tau/8,next=(k+1)*tau/8,v=add(mul(side,Math.cos(angle)),mul(up,Math.sin(angle))),w=add(mul(side,Math.cos(next)),mul(up,Math.sin(next))),A=add(base,mul(v,size*.09)),B=add(base,mul(w,size*.09)),M=add(m,mul(v,size*.24)),N=add(m,mul(w,size*.24)),T=add(tip,mul(v,size*.30)),U=add(tip,mul(w,size*.30));tri(A,M,B,col);tri(B,M,N,col);tri(M,T,N,tone(col,.96));tri(N,T,U,tone(col,.96));if(k%2===0){let end=add(T,mul(v,size*.10));tri(T,end,U,tone(col,1.05));if(pen&&k>=4)tri(M,T,add(T,mul(w,size*.035)),[.39,.16,.49]);}}}
 function daisy(o,a){flower(o,a,.010,[.98,.75,.04],9);berry(o,.004,.002,[.90,.59,.02]);}
 function plume(o,a){const col=bloom?[.72,.39,.58]:[.75,.67,.51];berry(o,.004,.006,bloom?[.50,.30,.42]:[.44,.33,.23]);for(let k=0;k<[4,7,10][L];k++){let z=k*2.4+a,p=add(o,rad(z,.0035*Math.sqrt((k+1)/10),.006));if(bloom)tube(o,p,.00075,.0004,col,3);else{let e=add(p,rad(z,.004,.005));tri(o,p,e,col);}}}
 const count=pack?1+Math.floor(d*([5,8,12][L]-1)):pen?1+Math.floor(d*2.99):Math.round((phys?[5,9,15][L]:[4,7,11][L])*(.30+.70*d));
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.22,.22),offset=R*(pack?.68:phys?.58:.30)*Math.sqrt(i/Math.max(1,count-1))*(.46+.54*d),o=rad(a,offset,.004),col=tone(green,j(.82,1.17));if(pack){rosette(o,Math.round([7,10,14][L]*(.55+.45*d)),j(.085,.13));if(i){let p=rad(a,offset*.55,.004);tube(p,o,.0016,.0011,stem,3);}if(!repro)continue;}
 const h=H*j(.72,1.02)*(.67+.33*d)*(pack?.83:1),nodes=Math.round((pen?6:phys?7:plu?8:4)+3*d),reach=R*j(.06,.22),w=pack?.002:pen?.006:phys?.0045:.004;let prev=o;
 for(let k=1;k<=nodes;k++){let t=k/nodes,p=add(o,rad(a,reach*t*t,h*t));tube(prev,p,w*(1-.55*t),w*(1-.55*t)*.95,stem,4);
 if(!dry&&(!pack||t<.7)){let az=a+k*1.57,len=(pack?.035:pen?.12:phys?.14:.13)*j(.78,1.23)*(1-.50*t),wide=len*(pack?.25:pen?.24:phys?.17:.29);if(plu||pack)leaf(p,az,len,wide,.15,col,true);else for(let side of [-1,1])leaf(p,az+side*1.57,len,wide,.14,col,true);}
 if(repro&&(pen&&t>.45||phys&&t>.58)){for(let b=0;b<(phys?4:2);b++){let az=a+b*tau/(phys?4:2)+k*.65,q=add(p,rad(az,pen?.023:.012,.009));tube(p,q,.0015,.001,stem,3);if(bloom)tubular(q,az,pen?.048:.029);else berry(q,.004,.009,[.39,.30,.19]);}}
 if(plu&&!dry&&t>.25&&t<.8){let az=a+k*2.4,q=add(p,rad(az,R*j(.12,.30),h*(1-t)*.6));tube(p,q,.002,.0009,stem,4);leaf(q,az,.085,.026,.1,col,true);leaf(q,az+2.1,.07,.024,.2,col,true);if(repro)for(let b=0;b<4;b++)plume(add(q,rad(b*2.4,.016,.022)),az);}
 prev=p;}
 if(pack&&repro){for(let k=0;k<[4,6,9][L];k++){let az=a+k*2.4,p=add(prev,rad(az,.025*Math.sqrt(k+1),j(.015,.045)));tube(prev,p,.0014,.0007,stem,3);if(bloom)daisy(p,az);else plume(p,az);}}
 if(plu&&repro){for(let k=0;k<[5,8,12][L];k++){let az=k*2.4,p=add(prev,rad(az,.018*Math.sqrt(k+1),j(.02,.035)));tube(prev,p,.0015,.0007,stem,3);for(let b=0;b<4;b++)plume(add(p,rad(b*2.4,.008,.008)),az);}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-packera-obovata",
  "scientific": "Packera obovata",
  "common": "Golden Groundsel",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAOB6",
  "morphology": "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242416909",
  "notes": "Broad oval basal leaves, smaller stem leaves and yellow radiate heads on slender pedicels. Separate ramets increase with development; foliage retained in dry stage. FNA and WFC document stolons/rhizomes; recommend bounded rosette colony overlay with illustrative 0/.25/.65/.85/1/1 extra-fill capacity, shade/moisture dependent, not measured or implemented. Fine botanical details simplified; existing nativity retained.",
  "stageLabels": {
    "leafy": "Leafy growth",
    "young": "Early seasonal bloom",
    "mature": "Flowering",
    "fall": "Fruit and seed",
    "dry": "Dry season"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent development varies basal ramet/stem count, shoot extent, node counts and branch architecture; season separate. ",
  "growthProfile": {
    "scientific": "Packera obovata",
    "habit": "Stoloniferous evergreen to semi-evergreen rosette perennial",
    "reference": {
      "height": [
        0,
        1.6666666666666667
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.4,
      "heightYears": 1.5,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=PAOB6"
      ],
      [
        "Supplemental botanical source",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=242416909"
      ]
    ],
    "note": "WFC upper flowering height 20 inches; foliage height and spread unverified. Zero lower bound means unknown minimum. Existing palette design retained; stock and time are editable estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 2754,
      "medium": 1002,
      "low": 444
    },
    "young": {
      "high": 7794,
      "medium": 3370,
      "low": 1564
    },
    "mature": {
      "high": 7794,
      "medium": 3370,
      "low": 1564
    },
    "fall": {
      "high": 6930,
      "medium": 2842,
      "low": 1284
    },
    "dry": {
      "high": 6450,
      "medium": 2650,
      "low": 1164
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
