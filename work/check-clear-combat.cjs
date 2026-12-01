const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const runtime={fs,vm,console,Blob,NativeURL:URL};
function bootstrap(html){
 let base=fs.readFileSync(path.join(__dirname,'check.cjs'),'utf8');base=base.slice(0,base.indexOf("el('campaign').value="));
 base=base.replace('focus(){},click()', 'focus(){},setAttribute(k,v){this[k]=v},click()').replace('showModal(){},close(){}','showModal(){this.open=true},close(){this.open=false}').replace('document:{getElementById:el','document:{documentElement:{setAttribute(k,v){this[k]=v}},getElementById:el').replace("URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}}","URL:class extends NativeURL{static createObjectURL(blob){context.lastBlob=blob;return 'blob:test'}static revokeObjectURL(){}}");base=base.replace('vm.createContext(context);',"for(const name of ['notes','summaries','combat','npcs','reference','dmReferences'])el('tab-'+name).dataset={tab:name};vm.createContext(context);");return base;
}
const tests=`
run("applyMode('dm');state.campaign='Test';state.campaignStarted=true;state.encounters=[{id:'saved',name:'Bears',notes:'Saved notes',foes:[{id:'template',name:'Bear',count:1,ac:12,maxHp:20,stats:''}]}];state.foeLibrary=[{id:'library',name:'Bear',ac:12,maxHp:20,stats:''}];state.combatants=[{id:'active',name:'Bear 6',kind:'Enemy',init:3,ac:9,hp:7,maxHp:20,conditions:'Prone',notes:''}];state.activeEncounterId='saved';state.encounterName='Bears';state.encounter='Active combat note';state.activeId='active';state.round=4;renderCombat()");
const saved=run('JSON.stringify(state.encounters)'),library=run('JSON.stringify(state.foeLibrary)'),before=run('JSON.stringify(state)');
context.confirm=()=>false;el('clearCombat').onclick();assert(run('JSON.stringify(state)')===before,'cancel leaves combat and libraries untouched');
context.confirm=()=>true;el('clearCombat').onclick();assert(run('state.combatants.length===0&&state.activeEncounterId===null&&state.activeId===null&&state.encounterName===String()&&state.encounter===String()&&state.round===1'),'clear resets all active combat state');assert(run('JSON.stringify(state.encounters)')===saved&&run('JSON.stringify(state.foeLibrary)')===library,'saved encounters and base library retained');assert(run('currentTabId')==='combat'&&el('combatants').innerHTML.includes('Your foes, ready when you are'),'clear displays the empty foes tab');assert(el('clearCombat').disabled===true,'clear button disables on empty combat');assert(run('dirty')===true,'clear is marked for the next save');assert(run('JSON.stringify(validate(JSON.parse(JSON.stringify(state))))===JSON.stringify(state)'),'cleared state remains a valid campaign save');
run("applyMode('player');state.combatants=[{id:'active',name:'Bear',kind:'Enemy',init:0,ac:12,hp:20,maxHp:20,conditions:'',notes:''}]");const playerState=run('JSON.stringify(state)');el('clearCombat').onclick();assert(run('JSON.stringify(state)')===playerState,'Player cannot clear combat');
console.log('Clear combat checks passed.');
`;

(async()=>{
 for(const name of ['dm-companion-v3.html']){
  console.log('CHECKING:',name);const html=fs.readFileSync(path.join(__dirname,'../outputs',name),'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  new vm.Script(script);await vm.runInNewContext('(async()=>{'+bootstrap(html)+tests+'})()',{...runtime,script,structuredClone});
 }
})().catch(error=>{console.error(error);process.exitCode=1});
