export function pondDepth(level,ground,auto){return auto?Math.max(0,Math.min(10,level-ground)):.65;}
export function reflectionChoice(ponds,x,y,z){let best=null,score=Infinity;for(const p of ponds){if(y<=p.level+.05)continue;const d=(x-p.x)**2+(z-p.z)**2+(y-p.level)**2*.35;if(d<score){best=p;score=d;}}return best;}
export function reflectedPoint(p,level){return [p[0],2*level-p[1],p[2]];}
export function waterFresnel(cosine){return .025+.975*(1-Math.max(0,Math.min(1,cosine)))**5;}
export const WATER_LOOKS={clear:{shallow:[.29,.43,.35],deep:[.055,.24,.27],alpha:[.18,.35]},natural:{shallow:[.25,.31,.17],deep:[.038,.145,.125],alpha:[.43,.48]},dark:{shallow:[.18,.24,.15],deep:[.023,.072,.066],alpha:[.66,.28]},blue:{shallow:[.20,.41,.43],deep:[.025,.16,.29],alpha:[.30,.45]}};
export function normalizeWaterLook(v={}){const n=(x,lo,hi,d)=>Number.isFinite(Number(x))&&x!==null&&x!==''?Math.max(lo,Math.min(hi,Number(x))):d;return {waterLook:Object.hasOwn(WATER_LOOKS,v?.waterLook)?v.waterLook:'natural',waterRipples:n(v?.waterRipples,0,100,55),flowSpeed:n(v?.flowSpeed,0,200,100),wetStone:v?.wetStone!==false,stoneDetail:n(v?.stoneDetail,0,100,65),splashAmount:n(v?.splashAmount,0,100,55),bottomGravel:n(v?.bottomGravel,0,100,0),caustics:n(v?.caustics,0,100,45),lifeMotion:n(v?.lifeMotion,0,100,55)};}
export function makeWaterKit(T,{renderer,scene,materials,cleanup}){
 const ponds=[],mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4(),clip=new T.Plane(new T.Vector3(0,1,0),0),size=new T.Vector2();
 const dir=new T.Vector3(),up=new T.Vector3(),eye=new T.Vector3();let target=null,failed=false,active=null;const flowClock={value:0},flowMaterials=new Map(),impactMaterials=new Map();let impactCount=0;const motions=[],floorEffects=[];let floorTriangles=0;const lights=[],lightPositions={value:Array.from({length:8},()=>new T.Vector4())},lightColors={value:Array.from({length:8},()=>new T.Vector4())},nightFactor={value:0};
 // Shared bounded light approximation for custom water shaders; ordinary meshes use actual spotlights.
 const lightGLSL=`
 uniform vec4 pondLightPositions[8];uniform vec4 pondLightColors[8];uniform float pondNight;
 vec3 pondGlow(vec3 p){vec3 outColor=vec3(0.);for(int i=0;i<8;i++){vec4 l=pondLightPositions[i];vec4 c=pondLightColors[i];float d=length(p-l.xyz);float a=max(0.,1.-d/max(.01,l.w));outColor+=c.rgb*c.a*a*a*.65;}return outColor*pondNight;}
 `;
 const lightUniforms=()=>({pondLightPositions:lightPositions,pondLightColors:lightColors,pondNight:nightFactor});
 function addLight({position,target,color,intensity,range,angle,lens}){
  if(lights.length>=8||intensity<=0)return false;const light=new T.SpotLight(color,0,range,angle*Math.PI/180,.5,2);light.position.copy(position);light.target.position.copy(target);light.castShadow=false;scene.add(light,light.target);lights.push({light,position:position.clone(),color:new T.Color(color),intensity,range,lens});return true;
 }
 const causticGLSL=`
 float pondCaustic(vec2 p,float t){vec2 q=p*4.;float a=sin(q.x+sin(q.y*.83+t*.7)*1.6+t*.54);float b=sin(q.y+sin(q.x*.72-t*.55)*1.45-t*.37);float c=sin((q.x+q.y)*.64+sin(q.x*.4-q.y*.5+t*.3));return pow(1.-abs(a*b*.65+c*.35),9.);}
 `;
 function addMotion(fn){if(motions.length>=240)return false;motions.push(fn);return true;}
 function addSwimmer(group,fn){scene.add(group);return addMotion(fn);}
 function addFloorCaustics(config,{vertices,depths,geo}){
  const c=normalizeWaterLook(config);if(!c.caustics||!vertices.length||floorTriangles+vertices.length/9>24000)return 0;
  const g=geo(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('waterDepth',new T.Float32BufferAttribute(depths,1));g.computeVertexNormals();
  const m=new T.ShaderMaterial({uniforms:{clock:flowClock,amount:{value:c.caustics/100},night:nightFactor,speed:{value:c.flowSpeed/100}},vertexShader:`attribute float waterDepth;varying vec3 wp;varying float wd;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wd=waterDepth;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 wp;varying float wd;uniform float clock;uniform float amount;uniform float night;uniform float speed;${causticGLSL}
   void main(){float pattern=pondCaustic(wp.xz,clock*speed);float fade=smoothstep(.035,.2,wd)*exp(-wd*.38);gl_FragColor=vec4(.72,.86,.65,pattern*fade*amount*(1.-night)*.32);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`,transparent:true,depthWrite:false,side:T.DoubleSide});materials.add(m);const mesh=new T.Mesh(g,m);mesh.renderOrder=123;mesh.castShadow=false;scene.add(mesh);floorEffects.push(mesh);floorTriangles+=vertices.length/9;return 1;
 }
 function addStoneCaustics(m,config,level){const c=normalizeWaterLook(config);if(!c.caustics)return m;const prior=m.onBeforeCompile,priorKey=m.customProgramCacheKey.bind(m);m.onBeforeCompile=function(shader,renderer){prior.call(this,shader,renderer);shader.uniforms.pondCausticClock=flowClock;shader.uniforms.pondCausticNight=nightFactor;shader.uniforms.pondCausticLevel={value:level};shader.uniforms.pondCausticAmount={value:c.caustics/100};shader.uniforms.pondCausticSpeed={value:c.flowSpeed/100};
  shader.vertexShader='varying vec3 pondCausticP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npondCausticP=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader=`varying vec3 pondCausticP;uniform float pondCausticClock,pondCausticNight,pondCausticLevel,pondCausticAmount,pondCausticSpeed;${causticGLSL}\n`+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float pcDepth=pondCausticLevel-pondCausticP.y;float pc=pondCaustic(pondCausticP.xz,pondCausticClock*pondCausticSpeed)*smoothstep(.02,.15,pcDepth)*exp(-max(0.,pcDepth)*.38);diffuseColor.rgb+=vec3(.22,.27,.15)*pc*pondCausticAmount*(1.-pondCausticNight);
  `);};const key=priorKey();m.customProgramCacheKey=()=>key+'|pond-caustics-v1';return m;}
 const vertex=`
 attribute float waterDepth;
 varying vec3 vWorld;
 varying float vDepth;
 void main(){vec4 p=modelMatrix*vec4(position,1.0);vWorld=p.xyz;vDepth=waterDepth;gl_Position=projectionMatrix*viewMatrix*p;}`;
 const fragment=`
 varying vec3 vWorld;varying float vDepth;
 uniform vec3 sky;uniform vec3 horizon;uniform vec3 sunColor;uniform vec3 sunDirection;
 ${lightGLSL}
 uniform sampler2D reflectionMap;uniform mat4 reflectionMatrix;uniform float hasReflection;uniform float rippleTime;uniform float rippleStrength;uniform float waveScale;uniform vec3 shallowColor;uniform vec3 deepColor;uniform vec2 opacityRange;
 void main(){
  vec3 viewDir=normalize(cameraPosition-vWorld);
  vec2 q=vWorld.xz;
  float u=dot(q,vec2(.81,.39))+rippleTime*.55*rippleStrength,v=dot(q,vec2(-.44,1.12))-rippleTime*.32*rippleStrength;
  float wave=sin(u*2.1+.55*sin(v*.9))*.50+sin(v*3.3+.65*cos(u*.6))*.27+sin((u+v)*5.4)*.12;
  vec2 ripple=vec2(cos(u*2.1+.55*sin(v*.9))*.055+sin((u+v)*5.4)*.021,cos(v*3.3+.65*cos(u*.6))*.043+cos((u-v)*4.2)*.018);
  ripple*=waveScale;vec3 n=normalize(vec3(ripple.x,1.,ripple.y));
  vec3 ray=reflect(-viewDir,n);
  float f=.025+.975*pow(1.-clamp(dot(n,viewDir),0.,1.),5.);
  vec3 refl=mix(horizon,sky,pow(clamp(ray.y,0.,1.),.6));
  vec4 uvp=reflectionMatrix*vec4(vWorld,1.);
  vec2 uv=uvp.xy/max(.00001,uvp.w)*.5+.5+ripple*.045;
  float inside=step(.002,uv.x)*step(.002,uv.y)*step(uv.x,.998)*step(uv.y,.998)*step(.00001,uvp.w);
  if(hasReflection>.5&&inside>.5)refl=texture2D(reflectionMap,uv).rgb;
  float deep=1.-exp(-max(0.,vDepth)*1.6);
  vec3 body=mix(shallowColor,deepColor,deep)*(1.+wave*.045*waveScale)*mix(1.,.15,pondNight);
  vec3 col=mix(body,refl,clamp(.11+f*.83,0.,.96));
  float glint=pow(max(0.,dot(ray,normalize(sunDirection))),95.);
  col+=sunColor*glint*.65*(1.-pondNight)+pondGlow(vWorld);
  float alpha=clamp(opacityRange.x+deep*opacityRange.y+f*.40,.12,1.);
  gl_FragColor=vec4(col,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
 function material(config){const c=normalizeWaterLook(config),look=WATER_LOOKS[c.waterLook];const m=new T.ShaderMaterial({uniforms:{...lightUniforms(),sky:{value:new T.Color('#a9c9d7')},horizon:{value:new T.Color('#d3dbca')},sunColor:{value:new T.Color('#fff0d7')},sunDirection:{value:new T.Vector3(0,1,0)},reflectionMap:{value:null},reflectionMatrix:{value:new T.Matrix4()},hasReflection:{value:0},rippleTime:{value:0},rippleStrength:{value:0},waveScale:{value:c.waterRipples/55},shallowColor:{value:new T.Vector3(...look.shallow)},deepColor:{value:new T.Vector3(...look.deep)},opacityRange:{value:new T.Vector2(...look.alpha)}},vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,side:T.DoubleSide});materials.add(m);return m;}
 // Texture-free flowing water: UV v is distance down a spillway, or upward on a jet.
 function flowMaterial(config,kind='cascade'){
  const c=normalizeWaterLook(config),key=kind+'|'+c.flowSpeed;if(flowMaterials.has(key))return flowMaterials.get(key);
  const m=new T.ShaderMaterial({uniforms:{...lightUniforms(),clock:flowClock,speed:{value:c.flowSpeed/100},jet:{value:kind==='jet'?1:0}},vertexShader:`varying vec2 vFlow;varying vec3 vFlowWorld;void main(){vFlow=uv;vFlowWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec2 vFlow;varying vec3 vFlowWorld;${lightGLSL}
uniform float clock;uniform float speed;uniform float jet;
   void main(){float x=vFlow.x,y=vFlow.y-clock*speed*1.65;
    float streak=pow(.5+.5*sin(x*47.+.85*sin(y*6.)),4.);
    float band=.5+.5*sin(y*18.+sin(x*23.)*1.1);
    float detail=pow(.5+.5*sin(y*32.+x*13.),6.);
    float foam=clamp(streak*.35+band*.23+detail*.18,0.,1.);
    float edge=jet>.5?1.:smoothstep(0.,.07,x)*smoothstep(0.,.07,1.-x);
    vec3 col=mix(vec3(.14,.40,.44),vec3(.84,.96,.94),clamp(.28+foam,0.,1.));
    gl_FragColor=vec4(col*mix(1.,.16,pondNight)+pondGlow(vFlowWorld),(.48+foam*.38)*edge);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,transparent:true,depthWrite:false,side:T.DoubleSide});materials.add(m);flowMaterials.set(key,m);return m;
 }
 // One foam patch and one bounded point cloud per impact; no per-frame CPU allocations.
 function impact(config,{position,width,rise,geo,seed=1}){
  const c=normalizeWaterLook(config);if(c.splashAmount<=0||impactCount>=64||width<=0)return 0;impactCount++;
  const key=c.flowSpeed+'|'+c.splashAmount;let pair=impactMaterials.get(key);
  if(!pair){const uniforms=()=>({clock:flowClock,speed:{value:c.flowSpeed/100},amount:{value:c.splashAmount/100}});
   const foam=new T.ShaderMaterial({uniforms:uniforms(),vertexShader:`varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float clock;uniform float speed;uniform float amount;
   void main(){float r=length(q);float t=clock*speed;float a=atan(q.y,q.x);float wave=pow(.5+.5*sin(r*35.-t*5.+sin(a*7.)*.65),8.);float fleck=pow(.5+.5*sin(q.x*78.+sin(q.y*53.)*2.+t*2.),5.);float mask=(1.-smoothstep(.25,1.,r))*smoothstep(0.,.12,r);float alpha=mask*(wave*.7+fleck*.35)*amount;gl_FragColor=vec4(.82,.94,.91,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`,transparent:true,depthWrite:false,side:T.DoubleSide});
   const drops=new T.ShaderMaterial({uniforms:uniforms(),vertexShader:`attribute vec3 spray;uniform float clock;uniform float speed;uniform float amount;varying float fade;
   void main(){float t=fract(spray.x+clock*speed*.85);vec3 p=position;p.x+=cos(spray.y)*spray.z*t;p.z+=sin(spray.y)*spray.z*t;p.y+=sin(t*3.14159)*spray.z*.72;fade=(1.-t)*amount;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(38./max(1.,-mv.z),1.,5.);}`,fragmentShader:`varying float fade;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.82,.95,.97,fade*(1.-smoothstep(.18,.5,r)));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`,transparent:true,depthWrite:false});materials.add(foam);materials.add(drops);pair={foam,drops};impactMaterials.set(key,pair);}
  const plane=geo(new T.PlaneGeometry(1,1));plane.rotateX(-Math.PI/2);const mesh=new T.Mesh(plane,pair.foam);mesh.position.copy(position);mesh.scale.set(width*1.15,1,width*.72);mesh.renderOrder=127;scene.add(mesh);
  const n=Math.min(36,Math.max(4,Math.round(c.splashAmount*.36))),pos=[],spray=[];let s=seed>>>0;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<n;i++){pos.push((rand()-.5)*width*.55,.02,(rand()-.5)*width*.15);spray.push(rand(),rand()*6.283,Math.min(1.3,Math.max(.12,rise*.27+width*.1))*(.3+.7*rand()));}
  const g=geo(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('spray',new T.Float32BufferAttribute(spray,3));const cloud=new T.Points(g,pair.drops);cloud.position.copy(position);cloud.frustumCulled=false;cloud.renderOrder=128;scene.add(cloud);return 2;
 }
 function add(mesh,level,x,z){mesh.renderOrder=125;mesh.castShadow=false;mesh.receiveShadow=false;ponds.push({mesh,level,x,z});}
 function lighting(light){const night=light.style==='night'?1:light.style==='dusk'?.75:0;nightFactor.value=night;for(let i=0;i<lights.length;i++){const a=lights[i];a.light.intensity=a.intensity*night*45;lightPositions.value[i].set(a.position.x,a.position.y,a.position.z,a.range);lightColors.value[i].set(a.color.r,a.color.g,a.color.b,a.intensity*.16);if(a.lens)a.lens.emissiveIntensity=night*a.intensity*.6;}for(const p of ponds){const u=p.mesh.material.uniforms;u.sky.value.set(light.sky).lerp(new T.Color(night?'#17283c':light.style==='evening'?'#8297b5':'#77a5cc'),.4);u.horizon.value.set(light.sky).lerp(new T.Color(night?'#293748':'#e2e5cf'),.5);u.sunColor.value.set(light.sun).multiplyScalar(light.style==='cloud'?.12:1);u.sunDirection.value.set(...light.direction);}}
 function reflect(camera,enabled,scenery){active=null;for(const p of ponds)p.mesh.material.uniforms.hasReflection.value=0;if(failed||!enabled||!ponds.length)return;
 const p=reflectionChoice(ponds,camera.position.x,camera.position.y,camera.position.z);if(!p)return;
 const oldTarget=renderer.getRenderTarget(),oldClip=renderer.clippingPlanes,oldShadow=renderer.shadowMap.needsUpdate,oldAuto=renderer.shadowMap.autoUpdate;const vis=ponds.map(p=>p.mesh.visible),floorVis=floorEffects.map(m=>m.visible);
 try{
  renderer.getSize(size);const long=Math.min(768,renderer.capabilities.maxTextureSize),ratio=size.x/Math.max(1,size.y),rw=Math.max(1,Math.round(long*Math.min(1,ratio))),rh=Math.max(1,Math.round(long/Math.max(1,ratio)));
  if(!target){target=new T.WebGLRenderTarget(rw,rh,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true});target.texture.colorSpace=T.LinearSRGBColorSpace;}else if(target.width!==rw||target.height!==rh)target.setSize(rw,rh);
  mirror.position.set(...reflectedPoint(camera.position.toArray(),p.level));camera.getWorldDirection(dir);dir.y=-dir.y;up.set(0,1,0).applyQuaternion(camera.quaternion);up.y=-up.y;mirror.up.copy(up);mirror.lookAt(eye.copy(mirror.position).add(dir));mirror.near=camera.near;mirror.far=camera.far;mirror.projectionMatrix.copy(camera.projectionMatrix);mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);mirror.updateMatrixWorld(true);matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
  for(const q of ponds)q.mesh.visible=false;for(const m of floorEffects)m.visible=false;clip.constant=-p.level+.012;renderer.clippingPlanes=[clip];renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;scenery?.follow(mirror);renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,mirror);
  const u=p.mesh.material.uniforms;u.reflectionMap.value=target.texture;u.reflectionMatrix.value.copy(matrix);u.hasReflection.value=1;active=p;
 }catch(e){failed=true;console.warn('Pond reflection unavailable; using sky reflection',e);}finally{renderer.setRenderTarget(oldTarget);renderer.clippingPlanes=oldClip;renderer.shadowMap.autoUpdate=oldAuto;renderer.shadowMap.needsUpdate=oldShadow;for(let i=0;i<ponds.length;i++)ponds[i].mesh.visible=vis[i];for(let i=0;i<floorEffects.length;i++)floorEffects[i].visible=floorVis[i];scenery?.follow(camera);}
 }
 cleanup.add(()=>target?.dispose());
 return {material,flowMaterial,impact,addLight,addMotion,addSwimmer,addFloorCaustics,addStoneCaustics,add,lighting,reflect,setMotion(t,s){flowClock.value=t;for(const fn of motions)fn(t);for(const p of ponds){p.mesh.material.uniforms.rippleTime.value=t;p.mesh.material.uniforms.rippleStrength.value=s;}},get count(){return ponds.length;},get reflected(){return !!active;}};
}