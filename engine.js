'use strict';
// All measurements are synthetic. Inputs are normalized stress indicators.
const tasks=[
 ['FiberTwin-AI','Optical margin breach','Path loss|Loss trend|Bend stress',(a,b,c)=>4*a+3*b+2*c+3*a*b-7],
 ['CriticalNet-AI','Dependent service outage','Hub load|Power deficit|Shared routes',(a,b,c)=>3*a+4*b+5*b*c-5.8],
 ['ZeroTrust-Telecom','Session requiring review','Login failures|Posture drift|Privilege change',(a,b,c)=>2*a+3*b+4*c+2*b*c-6.6],
 ['RuralConnect-AI','Remote service interruption','Loss rate|Backhaul load|Route isolation',(a,b,c)=>4*a+2*b+4*c*c-6],
 ['5G-Resilience-XAI','Cell service degradation','Delay|Handover failures|Radio noise',(a,b,c)=>2*a+4*b+3*c+2*a*c-6.5],
 ['DisasterNet-AI','Emergency site isolation','Storm exposure|Battery deficit|Road closure risk',(a,b,c)=>3*a+4*b+4*a*c-6],
 ['IoTShield-XAI','Gateway behavior anomaly','Traffic burst|Timing drift|Destination novelty',(a,b,c)=>3*a+5*b*c+2*c-5],
 ['GreenTelecom-AI','Next interval overload','Utilization|Demand growth|Neighbor load',(a,b,c)=>5*a+3*b+3*c-7],
 ['PON-Guardian','Branch maintenance event','Error rate|Reflection|Power drift',(a,b,c)=>2*a+4*b*b+5*c-6]
];
const range=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((x,y)=>x+y,0);
const sigmoid=z=>1/(1+Math.exp(-z));
function stream(seed){
 let s=seed>>>0;
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
}
function experiment(i,seed=42,shift=0){
 const rand=stream(seed+7919*i);
 function sample(id){
  const x=[rand(),rand(),rand()];
  const z=tasks[i][3](...x);
  // Shift changes the outcome process only in the test sample.
  const y=Number(rand()<sigmoid(z+(id>=800?shift*(x[0]-x[2]):0)));
  return {id,x,y};
 }
 const data=range(1200).map(sample),train=data.slice(0,800),test=data.slice(800);
 const w=[0,0,0,0];
 const features=x=>[1,...x.map(v=>2*v-1)];
 const score=x=>sigmoid(sum(features(x).map((v,j)=>v*w[j])));
 const pairs=train.map(r=>[features(r.x),r.y]);
 for(let epoch=0;epoch<100;epoch++){
  const g=[0,0,0,0];
  for(const [x,y] of pairs){
   const e=y-sigmoid(x[0]*w[0]+x[1]*w[1]+x[2]*w[2]+x[3]*w[3]);
   for(let j=0;j<4;j++)g[j]+=e*x[j];
  }
  for(let j=0;j<4;j++)w[j]+=g[j]/train.length;
 }
 for(const r of test){
  r.model=score(r.x);r.baseline=r.x[0];r.mean=sum(r.x)/3;
 }
 return {test,w,score};
}
function metrics(test,k,method){
 const order=test.slice().sort((a,b)=>b[method]-a[method]||a.id-b.id);
 const events=sum(test.map(r=>r.y)),hits=sum(order.slice(0,k).map(r=>r.y));
 return {events,hits,falseAlerts:k-hits,misses:events-hits,recall:hits/(events||1),precision:hits/k};
}
// Four splitters share a feeder. One spare route can reconnect whole branches only.
function fiber(split,cut,spare,loss,technology){
 const demand=split*(technology==='GPON'?2:4);
 const branches=range(4).map(j=>{
  const margin=30-(3.4*Math.log2(split)+0.32*(5+4*j)+2+loss);
  return {j,margin,down:cut===4||cut===j,homes:split};
 });
 let room=spare;
 for(const b of branches){
  b.restored=b.down&&b.margin>=0&&room>=demand;
  if(b.restored)room-=demand;
  b.up=b.margin>=0&&(!b.down||b.restored);
 }
 return {branches,offline:branches.filter(b=>!b.up).length*split,room};
}
// Single resource queue. Compare two schedules under identical jobs.
function dispatch(i,rows){
 const jobs=rows.slice(0,6).map(({id,x,model},j)=>({
  id,minutes:10+Math.round(50*x[2]),weight:Math.round(10+90*x[1]),
  risk:model,critical:j===1||j===4}));
 const cost=list=>{let time=0;return Math.round(sum(list.map(r=>{
  time+=r.minutes;return time*r.weight*r.risk*(i===5&&r.critical?3:1);
 })))};
 const priority=r=>r.weight*r.risk*(i===5&&r.critical?3:1)/r.minutes;
 const sorted=jobs.slice().sort((a,b)=>priority(b)-priority(a));
 return {sorted,before:cost(jobs),after:cost(sorted)};
}
function energy(rows,limit){
 const sleep=rows.filter(r=>r.model<limit&&r.x[0]<0.35);
 return {sleep:sleep.length,saved:sleep.length*0.4,overloads:sum(sleep.map(r=>r.y))};
}
if(typeof module!=='undefined')module.exports={tasks,range,sum,experiment,metrics,fiber,dispatch,energy,sigmoid};
