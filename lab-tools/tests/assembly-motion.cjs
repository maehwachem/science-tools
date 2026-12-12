// One apparatus geometry must supply each projection and its overview.
const assert=require('node:assert/strict'),{w,frame,errors}=require('./harness.cjs')(),A=w.CLAMP_MODEL;
for(const u of [0,.2,.5,.8,1]){const m=A.build(u),front=A.render(m,90),side=A.render(m,90);assert.equal(front,side);const fixed=m.parts.filter(p=>p.id.startsWith('fixed-'));assert.equal(JSON.stringify(fixed),JSON.stringify(A.build(0).parts.filter(p=>p.id.startsWith('fixed-'))));}
for(const t of [0,.3,.6,1]){const f=frame('rack',1,t);assert(f.querySelector('[data-inserting-tube]'));assert(f.querySelector('[data-rack-hole]')||f.querySelector('[data-part="tube-rack"]'));const h=frame('holder',1,t);assert(h.querySelector('[data-part="test-tube-holder"]'));}
for(const id of ['retriever','hotstirrer']){const k=id==='retriever'?3:8;const f=frame(id,k,1);if(id==='retriever'){assert(f.querySelector('[data-waste-container]'));assert(f.querySelector('[data-waste-cap]'));}}
assert(!frame('volflask',4,1).querySelector('[data-two-point-support]'));assert.deepEqual(errors,[]);console.log('PASS shared clamp, rack/holder assemblies and final flask release');w.close();
