// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":15.5,"w":13,"type":"plum"};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,mock=cfg.type==='mock',plum=cfg.type==='plum',cherry=cfg.type==='cherry',bur=cfg.type==='bur',live=cfg.type==='live',oak=bur||live,wood=plum?[.29,.21,.19]:cherry?[.37,.29,.27]:mock?[.40,.32,.25]:[.37,.32,.26],green=fall&&!live?(cherry||plum?[.76,.63,.20]:bur?[.61,.43,.20]:[.50,.49,.24]):live?[.16,.34,.18]:[.25,.43,.20],leafOn=live||!dry,flowering=bloom,fruits=fall||dry&&!live;
 function lobed(o,a,len,w,c){let old=[o,o,o],u=rad(a+Math.PI/2,1,0);const n=[6,8,10][L];for(let k=1;k<=n;k++){let t=k/n,mid=add(o,rad(a,len*t,len*.12*Math.sin(Math.PI*t))),ww=w*Math.sin(Math.PI*t)**.72*(.53+.47*t)*(k%2?.36:1),q=[add(mid,mul(u,ww)),mid,add(mid,mul(u,-ww))];for(let s=0;s<2;s++){tri(old[s],q[s],q[s+1],c);tri(old[s],q[s+1],old[s+1],tone(c,s?.86:1));}old=q;}}
 function stemColor(){return dry?wood:[.33,.41,.22];}
 function foliage(o,a,size){let n=[3,5,7][L];for(let k=0;k<n;k++){let t=(k+.5)/n,az=a+k*2.39996,p=add(o,rad(az,size*j(.06,.40),size*j(-.16,.24))),len=size*j(.40,.64),col=tone(green,j(.75,1.25));if(L>0)tube(o,p,.0015,.0007,stemColor(),3);if(bur)lobed(p,az,len,len*.25,col);else leaf(p,az,len,len*(live?.22:plum?.15:cherry?.21:.31),j(-.28,.30),col,!live&&!mock);}}
 function blossom(o,a){let w=mock?.014:plum?.009:.006;flower(o,a,w,[.96,.94,.87],mock?4:5);berry(o,w*.25,w*.13,[.91,.67,.12]);}
 function repro(o,a,size){if(oak){if(flowering){for(let k=0;k<3;k++){let p=add(o,rad(a+k*2.4,size*.04,-size*.06)),q=add(p,[0,-size*.12,0]);tube(p,q,.003,.001,[.62,.59,.27],3);for(let b=1;b<=4;b++)berry(add(p,mul(sub(q,p),b/4)),size*.008,size*.014,[.68,.61,.30]);}}else if(fruits){let p=add(o,[0,-size*.04,0]),w=bur?.028:.010;berry(p,w,w*1.2,[.42,.25,.12]);berry(add(p,[0,w*.6,0]),w*1.16,w*.46,[.45,.40,.23]);if(bur)for(let k=0;k<8;k++){let az=k*tau/8,q=add(p,rad(az,w*1.08,w*.62));tri(q,add(q,rad(az,w*.30,w*.50)),add(q,rad(az+.8,w*.16,-w*.14)),[.52,.45,.29]);}}}else if(cherry){let e=add(o,rad(a,.05,-.12));tube(o,e,.002,.001,wood,3);for(let k=1;k<=7;k++){let p=add(o,mul(sub(e,o),k/8));for(let side of [-1,1]){let az=a+side*1.57,q=add(p,rad(az,.014,.005));tube(p,q,.001,.0006,wood,3);if(flowering)blossom(q,az);else berry(q,.007,.008,[.23,.08,.12]);}}}else{for(let k=0;k<3;k++){let p=add(o,rad(a+k*2.4,.022,.013));if(flowering)blossom(p,a+k);else if(plum)berry(p,.014,.015,[.76,.18,.11]);else berry(p,.005,.009,[.46,.34,.21]);}}}
 const trunks=mock?2+Math.floor(d*3.9):plum?1+Math.floor(d*3.9):1;for(let t=0;t<trunks;t++){let az=t*2.4+j(-.18,.18),root=rad(az,t?R*(plum?.34:.13)*Math.sqrt(t/trunks):0,0),h=H*(.70+.30*d)*(t?j(.54,.90):1),top=add(root,rad(az,t?R*.22:live?R*.035:R*.035,h*(live?.57:oak?.83:1))),trunkW=R*(live?.105:bur?.095:cherry?.06:plum?.045:.025)/(1+.25*t);let prev=root;for(let k=1;k<=7;k++){let u=k/7,p=add(root,mul(sub(top,root),u));p=add(p,rad(az+Math.PI/2,Math.sin(u*Math.PI*1.6)*R*(plum?.04:.013),0));tube(prev,p,trunkW*(1-.88*(k-1)/7),trunkW*(1-.88*u),tone(wood,j(.85,1.12)),[5,7,9][L]);prev=p;}
 const n=Math.round((oak?[10,15,21][L]:[6,9,11][L])*(.36+.64*d));for(let i=0;i<n;i++){let u=(i+.5)/n,angle=i*2.39996+t*1.7+j(-.2,.2),y=live?.38+.57*u:bur?.31+.65*u:mock?.15+.78*u:.30+.66*u,start=add(root,mul(sub(top,root),y)),shape=live?Math.sin(Math.PI*(.17+.68*u))**.60:Math.sin(Math.PI*(.13+.83*u))**.72,reach=R*shape*j(.72,1.06)*(.62+.38*d)/(1+.19*t),rise=live?H*(.10+.17*u):bur?H*(.10+.09*u):reach*j(.25,.55),bend=add(start,rad(angle,reach*.56,rise*(live?.22:.50))),end=add(start,rad(angle,reach,rise));let bw=trunkW*(oak?.40:.24)*(1-.48*u);tube(start,bend,bw,bw*.65,wood,[4,6,8][L]);tube(bend,end,bw*.65,bw*.14,wood,[4,6,8][L]);
 const branches=Math.round([2,4,5][L]*(.48+.52*d));for(let b=0;b<branches;b++){let q=(b+1)/(branches+1),o=q<.56?add(start,mul(sub(bend,start),q/.56)):add(bend,mul(sub(end,bend),(q-.56)/.44)),a2=angle+(b%2?1:-1)*j(.47,1.36),len=reach*j(.17,.35)*(1-.40*q),tip=add(o,rad(a2,len,len*j(.12,.65)));tube(o,tip,bw*.16,bw*.035,wood,3);let sprays=[3,4,5][L];for(let k=0;k<sprays;k++){let p=add(o,mul(sub(tip,o),(k+1)/sprays)),a3=a2+(k%2?1:-1)*j(.7,1.4),z=add(p,rad(a3,len*.27,len*.12));tube(p,z,bw*.026,bw*.009,wood,3);if(leafOn)foliage(z,a3,Math.min(R*(oak?.18:.15),mock?.15:plum?.26:cherry?.48:1.05)*j(.75,1.16));if(plum&&k%3===0)tube(z,add(z,rad(a3,.06,.018)),.004,.0006,wood,3);if((flowering||fruits)&&k===sprays-1&&r()<.52)repro(z,a3,Math.min(.6,R*.13));}}
 if(leafOn)foliage(end,angle,Math.min(R*.19,oak?1.1:.4));}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-prunus-angustifolia",
  "scientific": "Prunus angustifolia",
  "common": "Chickasaw Plum",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PRAN3",
  "morphology": "https://plants.ces.ncsu.edu/plants/prunus-angustifolia/",
  "notes": "Low crooked stems, slender reddish twigs with thornlike tips, narrow toothed leaves, white flower clusters and red plums. NC State documents suckering thickets. Increasing within-footprint stems represent suckers, not off-footprint growth; recommend separate woody-thicket overlay only after management opt-in, not low groundcover. Foliage sprays enlarged for canopy visualization; reproductive details simplified. No nativity changes. Reduced twig/spray subdivisions and enlarged leaf silhouettes for lower geometry cost; high and medium detail include simple petioles connecting spray leaves.",
  "stageLabels": {
    "leafy": "Leafy crown",
    "young": "Early seasonal growth",
    "mature": "Flowering crown",
    "fall": "Fruit and fall foliage",
    "dry": "Dormant branching"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Scaffold and secondary branch counts, branch lengths, stem count where appropriate, and crown dimensions vary independently with development; seasonal states independent.",
  "growthProfile": {
    "scientific": "Prunus angustifolia",
    "habit": "Twiggy suckering deciduous shrub or small tree",
    "reference": {
      "height": [
        15,
        30
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 15.5,
      "spread": 13,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 10,
      "spreadYears": 12
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=PRAN3"
      ],
      [
        "Supplemental botanical source",
        "https://plants.ces.ncsu.edu/plants/prunus-angustifolia/"
      ]
    ],
    "note": "WFC describes 15–30 ft trees but notes typical height around 15 ft; spread unverified. Zero lower bound denotes unknown minimum for explicit upper limit. Existing palette targets retained; installation stock and timing editable estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 140600,
      "medium": 44024,
      "low": 5128
    },
    "young": {
      "high": 147596,
      "medium": 49370,
      "low": 6712
    },
    "mature": {
      "high": 147596,
      "medium": 49370,
      "low": 6712
    },
    "fall": {
      "high": 144416,
      "medium": 46940,
      "low": 5992
    },
    "dry": {
      "high": 16540,
      "medium": 9896,
      "low": 3040
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
