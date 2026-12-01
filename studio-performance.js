export function navigationPolicy({mode='auto',moving=false,plants=0,triangles=0,parts=0,averageMs=0,baseRatio=1,exporting=false,mobile=false}={}){
 const full=Math.max(.5,Math.min(1.5,Number.isFinite(baseRatio)?baseRatio:1)),heavy=plants>=200||triangles>=450000||parts>=3000||averageMs>24,veryHeavy=plants>=5000||triangles>=900000||parts>=10000||averageMs>55,extreme=plants>=10000||triangles>=1350000||parts>=20000||averageMs>100;
 const reduced=!exporting&&moving&&(mode==='fast'||mode==='auto'&&heavy),tier=extreme?'extreme':veryHeavy?'heavy':'normal',cap=mode==='fast'?(extreme?.5:veryHeavy?.55:.7):(extreme?.55:veryHeavy?.65:.85);
 return {reduced,ratio:reduced?Math.min(full,mobile?Math.max(.5,cap-.10):cap):full,heavy,tier,groundDetail:!(reduced&&(veryHeavy||mobile)),settleMs:extreme?300:veryHeavy?240:180};
}
export function navigationDrag(d){return !!(d?.moved&&(d.walk||d.pan||!d.edit||(!d.candidate&&d.mode!=='place')));}
export function lodChanged(previous,next){return !previous||previous.revision!==next.revision||previous.h!==next.h||previous.fov!==next.fov||previous.x!==next.x||previous.y!==next.y||previous.z!==next.z;}
export function cameraChanged(previous,next){return !previous||previous.some((v,k)=>Math.abs(v-next[k])>1e-7);}
export function meanFrame(previous,ms){return previous>0?previous*.82+Math.max(0,ms)*.18:Math.max(0,ms);}
