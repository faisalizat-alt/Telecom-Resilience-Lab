// Minimal DOM harness for view logic. Run with node smoke.js
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={},get=id=>nodes[id]??={value:0,click(){}};
for(const [id,value] of Object.entries({seed:42,k:60,shift:0,split:32,tech:1,cut:4,spare:128,loss:0,limit:.1,x0:70,x1:55,x2:40}))get(id).value=value;
let csv;
const context=vm.createContext({document:{getElementById:get,querySelector:get,createElement:get},URL:{createObjectURL:b=>{csv=b}},Blob,setTimeout:()=>{}});
vm.runInContext(fs.readFileSync('engine.js','utf8')+'\n'+fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0],context);
assert.match(get('network').innerHTML,/64 of 128/);
get('spare').value=0;context.draw();assert.match(get('network').innerHTML,/128 of 128/);
for(let i=0;i<10;i++){
 context.show(i);assert.match(get('result').innerHTML,/Recall|recall/);
 assert.doesNotMatch(get('result').innerHTML,/undefined|NaN/);
}
get('shift').value=4;get('seed').value=46;get('k').value=120;context.refresh();
get('export').onclick();csv.text().then(s=>{assert.equal(s.split('\n').length,3601);console.log('View and export checks passed')});
