const {tasks,range,sum,experiment,metrics,fiber,dispatch,energy,sigmoid}=require('./engine');
const assert=require('node:assert/strict');
const csv=['project,seed,shift,budget,method,events,hits,falseAlerts,misses,recall,precision'];
for(const i of range(9))for(const seed of [42,43,44,45,46])for(const shift of [0,4]){
 const {test,w}=experiment(i,seed,shift);
 assert.equal(new Set(test.map(r=>r.id)).size,400);
 for(const r of test){
  assert.ok(r.id>=800&&r.model>0&&r.model<1);
  assert.ok(Math.abs(sigmoid(w[0]+sum(r.x.map((x,j)=>(2*x-1)*w[j+1])))-r.model)<1e-12);
 }
 for(const k of [20,60,120])for(const method of ['model','baseline','mean']){
  const m=metrics(test,k,method);
  assert.equal(m.hits+m.misses,m.events);assert.equal(m.falseAlerts+m.hits,k);
  csv.push([tasks[i][0],seed,shift,k,method,...Object.values(m)].join(','));
 }
 assert.ok(dispatch(i,test).after<=dispatch(i,test).before);
 assert.equal(energy(test,0).sleep,0);
}
assert.deepEqual(experiment(0).test,experiment(0).test);
assert.equal(fiber(16,4,0,0,'GPON').offline,64);
assert.equal(fiber(16,4,64,0,'GPON').offline,32);
assert.equal(fiber(16,4,64,0,'XGS-PON').offline,48);
assert.equal(fiber(16,-1,0,0,'GPON').offline,0);
assert.equal(fiber(64,-1,0,12,'GPON').offline,256);
assert.equal(metrics([{id:1,y:0,model:.8},{id:2,y:1,model:.2}],1,'model').hits,0);
console.log(csv.join('\n'));
