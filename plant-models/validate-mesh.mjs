// MIT — reusable engine-independent botanical mesh validation.
export function validate(build,{seeds=[42,73,104,135,166],budget={high:600000,medium:300000,low:150000}}={}){
 const stages=['leafy','young','mature','fall','dry'],details=['high','medium','low'],counts={},warnings=[],errors=[];let cases=0;
 function check(a,key,detail){
 const {positions:p,normals:n,colors:c}=a;
 if(![p,n,c].every(x=>x instanceof Float32Array)||!p.length||p.length%9||p.length!==n.length||p.length!==c.length)throw Error(key+': invalid buffers');
 let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(let i=0;i<p.length;i++){if(!Number.isFinite(p[i])||!Number.isFinite(n[i])||!Number.isFinite(c[i])||c[i]<0||c[i]>1)throw Error(key+': invalid vertex');const j=i%3;min[j]=Math.min(min[j],p[i]);max[j]=Math.max(max[j],p[i]);}
 if(max.some((v,i)=>v<=min[i]))throw Error(key+': zero extent');
 if(p.length/9>budget[detail])warnings.push(key+': triangle budget exceeded');
 return p.length/9;
 }
 const equal=(a,b)=>['positions','normals','colors'].every(k=>a[k].length===b[k].length&&a[k].every((v,i)=>v===b[k][i]));
 for(const stage of stages){counts[stage]={};for(const detail of details){for(const seed of seeds){try{const count=check(build(seed,stage,detail),stage+'/'+detail+'/'+seed,detail);if(seed===seeds[0])counts[stage][detail]=count;cases++;}catch(e){errors.push(String(e));}}}}
 try{const a=build(seeds[0],'mature','low');if(!equal(a,build(seeds[0],'mature','low')))errors.push('Seed repeatability failed');if(equal(a,build(seeds[1]??73,'mature','low')))errors.push('Seed variation failed');}catch(e){errors.push(String(e))}
 return {passed:errors.length===0,cases,counts,warnings,errors};
}
