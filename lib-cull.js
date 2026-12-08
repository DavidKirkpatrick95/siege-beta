(function(){
const L=window.LIB,T=window.THREE;if(!L||!T)return;
const C={list:[],own:new WeakMap(),scan:0,fits:0,on:true};L.cull=C;
const M=new T.Matrix4(),v=new T.Vector3(),lo=new T.Vector3(),hi=new T.Vector3();
function adopt(m){const g=m.geometry;if(!g||!g.attributes||!g.attributes.position)return;let base=g.userData.cullBase;if(!base){if(!g.boundingSphere)g.computeBoundingSphere();base=g.userData.cullBase=g.boundingSphere.clone()}
 const o=C.own.get(g);if(o&&o!==m){const g2=new T.BufferGeometry();g2.index=g.index;for(const k in g.attributes)g2.setAttribute(k,g.attributes[k]);for(const q of g.groups)g2.addGroup(q.start,q.count,q.materialIndex);g2.userData.cullBase=base.clone();m.geometry=g2;C.own.set(g2,m)}else C.own.set(g,m);
 m.userData.cull=2;C.list.push({m,v:-1,c:-1});}
function fit(r){const m=r.m,g=m.geometry,base=g.userData.cullBase,n=m.count;r.v=m.instanceMatrix.version;r.c=n;if(!n){m.frustumCulled=false;return}
 lo.set(1e9,1e9,1e9);hi.set(-1e9,-1e9,-1e9);let rs=0;for(let i=0;i<n;i++){m.getMatrixAt(i,M);const e=M.elements;v.copy(base.center).applyMatrix4(M);if(!(v.x===v.x)){m.frustumCulled=false;return}lo.min(v);hi.max(v);const s=Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]));if(s>rs)rs=s}
 const s=g.boundingSphere||(g.boundingSphere=new T.Sphere());s.center.addVectors(lo,hi).multiplyScalar(.5);s.radius=lo.distanceTo(hi)*.5+base.radius*rs+3;m.frustumCulled=true;C.fits++}
C.step=function(){if(!C.on||typeof scene==='undefined')return;const now=performance.now();
 if(now-C.scan>1500){C.scan=now;scene.traverse(o=>{if(o.isInstancedMesh&&!o.frustumCulled&&!o.userData.cull&&!o.userData.nocull)adopt(o)});for(let i=C.list.length-1;i>=0;i--)if(!C.list[i].m.parent)C.list.splice(i,1)}
 for(const r of C.list){const m=r.m;if(m.instanceMatrix.version!==r.v||m.count!==r.c)fit(r)}};
C.off=function(){C.on=false;for(const r of C.list)r.m.frustumCulled=false};
function loop(){C.step();requestAnimationFrame(loop)}requestAnimationFrame(loop);
})();
