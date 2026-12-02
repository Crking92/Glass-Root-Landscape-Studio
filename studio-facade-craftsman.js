/* MIT original architectural concept preset. Feet, front-relative; no client data. */
export function drawCraftsmanFacade({s,F,WH,material,trim,glass,door,darkTrim,paleDoor,shutter,windows=true,garage=true,mirror=1}) {
 const L=s.span,at=(u,y,w,h,d=.10,off=.05,m=trim)=>s.box(m,u*mirror,y,w,h,d,off);
 if(!Number.isFinite(L)||!Number.isFinite(WH)||L<=0||WH<=0)return;
 const band=Math.min(2.15,WH*.13),du=garage?L*.21:0,doorW=Math.min(3.2,L*.105),doorH=Math.min(7,WH*.45),gu=-L*.125,gw=Math.min(16,L*.46),gh=Math.min(7.4,WH*.45),stone=material('limestone');
 const segment=(a,b)=>{if(b-a>.16){const w=b-a;at((a+b)/2,F+band*.5,w,band,.20,.10,stone);at((a+b)/2,F+band,w+.08,.15,.28,.14,trim);}};
 if(garage){segment(-L/2,gu-gw/2-.12);segment(gu+gw/2+.12,du-doorW/2-.25);}else segment(-L/2,du-doorW/2-.25);
 segment(du+doorW/2+.25,L/2);
 if(garage){at(gu,F+gh/2,gw+.20,gh+.18,.18,.12);at(gu,F+gh/2,gw,gh,.12,.23,paleDoor);for(let k=1;k<4;k++)at(gu,F+gh*k/4,gw,.045,.04,.31,darkTrim);for(let k=1;k<4;k++)at(gu-gw/2+gw*k/4,F+gh/2,.045,gh,.03,.31,darkTrim);}
 at(du,F+doorH/2,doorW+.35,doorH+.24,.25,.17,darkTrim);at(du,F+doorH/2,doorW+.12,doorH+.12,.12,.32,trim);at(du,F+doorH/2,doorW,doorH,.11,.39,door);
 if(!windows)return;
 const win=(u,y,w,h,sh=true)=>{const sw=Math.min(.85,w*.30);at(u,y,w+.18,h+.18,.14,.16,trim);at(u,y,w,h,.08,.25,glass);at(u,y,.055,h,.04,.30);at(u,y,w,.055,.04,.30);at(u,y-h*.18,w,.08,.04,.30);if(sh)for(const sign of [-1,1]){const c=u+sign*(w/2+.15+sw/2);if(Math.abs(c)+sw/2>L/2-.04)continue;at(c,y,sw,h+.14,.12,.14,shutter);for(const yy of [y-h*.28,y+h*.28])at(c,yy,sw,.15,.04,.22,shutter);for(const xx of [-.16,.16])at(c+xx*sw,y,.025,h,.02,.22,darkTrim);}};
 const lw=Math.min(3.35,L*.11),lh=Math.min(4.5,WH*.26);win(L*.386,F+Math.max(band+lh/2+.25,WH*.31),lw,lh);
 if(WH>=14){const y=F+WH*.78,h=Math.min(3.9,WH*.22),w=Math.min(3.05,L*.10);for(const u of [-L*.32,-L*.09,L*.385])win(u,y,w,h);if(garage)win(du,y,Math.min(1.65,L*.052),h*.88,false);}
}
