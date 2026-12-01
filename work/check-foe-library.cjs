const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const runtime={fs,vm,console,Blob,NativeURL:URL};
function bootstrap(html){
 let base=fs.readFileSync(path.join(__dirname,'check.cjs'),'utf8');base=base.slice(0,base.indexOf("el('campaign').value="));
 base=base.replace('focus(){},click()', 'focus(){},setAttribute(k,v){this[k]=v},click()').replace('showModal(){},close(){}','showModal(){this.open=true},close(){this.open=false}').replace('document:{getElementById:el','document:{documentElement:{setAttribute(k,v){this[k]=v}},getElementById:el').replace("URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}}","URL:class extends NativeURL{static createObjectURL(blob){context.lastBlob=blob;return 'blob:test'}static revokeObjectURL(){}}");base=base.replace('vm.createContext(context);',"for(const name of ['notes','summaries','combat','npcs','reference','dmReferences'])el('tab-'+name).dataset={tab:name};vm.createContext(context);");return base;
}
const tests=`
assert(run('state.foeLibrary.length')===0,'fresh campaign has an empty foe library');
assert(run('JSON.stringify(foeNames("Bear",1))')==='["Bear"]','single unnumbered foe keeps its name');
assert(run('JSON.stringify(foeNames("Bear",2))')==='["Bear 1","Bear 2"]','unnumbered group starts at one');
assert(run('JSON.stringify(foeNames("Bear 6",3))')==='["Bear 6","Bear 7","Bear 8"]','numbered group begins at supplied suffix');
assert(run('JSON.stringify(foeNames("Bear 6",1))')==='["Bear 6"]','single numbered foe retains suffix');
let rejected=false;try{run('foeNames("Bear 9007199254740991",3)')}catch(error){rejected=true}assert(rejected,'overflowing numbering range rejected');
context.raw=['Bear','Challenge 1 (200 XP), Large beast, unaligned','HP 20 (3d10 + 3) AC 12 SPD 40 ft.','STR DEX CON INT WIS CHA','16 (+3) 10 (+0) 12 (+1) 2 (-4) 13 (+1) 7 (-2)','Actions','Claw','Melee Weapon Attack: +5 to hit. Hit: 7 slashing damage.'].join(String.fromCharCode(10));
el('cNotes').value=context.raw;el('cNotes').oninput();el('cName').value='Bear 6';el('cCount').value='3';el('cCount').oninput();assert(el('quickFoeNumberPreview').textContent==='Will add: Bear 6, Bear 7, Bear 8','quick foe previews numbering');el('combatForm').onsubmit({preventDefault(){}});
assert(run('state.combatants.map(c=>c.name).join(",")')==='Bear 6,Bear 7,Bear 8','quick foe adds supplied sequence');assert(run('state.foeLibrary.length')===1&&run('state.foeLibrary[0].name')==='Bear','copies share one base library entry');
const cid=run('state.combatants[0].id');for(const [key,value] of [['hp',4],['ac',9]])el('combatants').onchange({target:{dataset:{cfield:key},type:'number',value,closest:()=>({dataset:{cid}})}});
assert(run('state.foeLibrary[0].ac')===12&&run('state.foeLibrary[0].maxHp')===20,'live damage and AC changes do not alter saved bases');
run('state.combatants=[];renderCombat()');assert(run('state.foeLibrary.length')===1,'removing active foes retains library');
run('openEncounterEditor()');el('newFoeStats').value=context.raw;el('newFoeStats').oninput();el('newFoeName').value='Bear 10';el('newFoeCount').value='2';el('newFoeCount').oninput();assert(el('newFoeNumberPreview').textContent==='Will add: Bear 10, Bear 11','prepared foe previews numbering');el('registerFoe').onclick();el('encName').value='Bear encounter';el('saveEncounter').onclick();assert(run('state.encounters.length')===1&&run('state.foeLibrary.length')===1,'encounter saves retain and deduplicate bases');
run('activateEncounter(state.encounters[0].id)');assert(run('state.combatants.map(c=>c.name).join(",")')==='Bear 10,Bear 11'&&run('state.combatants.every(c=>c.hp===20&&c.ac===12)'),'saved encounter uses sequence and restores full base stats');
const id=run('state.foeLibrary[0].id');run('openFoeLibrary()');assert(el('foeLibraryList').innerHTML.includes('Base HP 20'),'library displays original HP');el('foeLibraryList').onclick({target:{closest:s=>s==='[data-library-use]'?{dataset:{libraryUse:id}}:null}});assert(el('cName').value==='Bear'&&Number(el('cAC').value)===12&&Number(el('cHP').value)===20,'library reuse fills quick foe with original stats');
run("openFoeLibrary('prepare')");el('foeLibraryList').onclick({target:{closest:s=>s==='[data-library-use]'?{dataset:{libraryUse:id}}:null}});assert(el('newFoeName').value==='Bear'&&Number(el('newFoeHP').value)===20,'library reuse fills prepare encounter');
el('foeLibrarySearch').value='goblin';el('foeLibrarySearch').oninput();assert(el('foeLibraryList').innerHTML.includes('No matching foes'),'library search filters entries');
el('exportFoeLibrary').onclick();const exported=JSON.parse(await context.lastBlob.text());assert(exported.format==='session-tracker-foe-library'&&exported.foes[0].stats===context.raw,'standalone library export retains full card');
const before=run('state.foeLibrary.length');el('foeLibraryFile').files=[{size:100,text:async()=>JSON.stringify(exported)}];await el('foeLibraryFile').onchange();assert(run('state.foeLibrary.length')===before,'library import avoids duplicate templates');
const data=JSON.parse(run('JSON.stringify(state)'));delete data.foeLibrary;data.combatants[0].ac=9;data.combatants[0].hp=2;context.legacy=data;run('validate(legacy)');assert(run('legacy.foeLibrary.length')===1&&run('legacy.foeLibrary[0].ac')===12&&run('legacy.foeLibrary[0].maxHp')===20,'older saves backfill base stats from saved encounters and cards');
const onlyActive=JSON.parse(JSON.stringify(data));onlyActive.encounters=[];context.onlyActive=onlyActive;run('validate(onlyActive)');assert(run('onlyActive.foeLibrary[0].ac')===12&&run('onlyActive.foeLibrary[0].maxHp')===20,'older active-only save recovers original stats rather than current HP/AC');
assert(run('JSON.stringify(validate(JSON.parse(JSON.stringify(state))))===JSON.stringify(state)'),'campaign save round trip keeps library');
const malformed=structuredClone(exported);malformed.foes[0].maxHp=-1;const original=run('JSON.stringify(state.foeLibrary)');el('foeLibraryFile').files=[{size:100,text:async()=>JSON.stringify(malformed)}];await el('foeLibraryFile').onchange();assert(run('JSON.stringify(state.foeLibrary)')===original,'bad library import leaves existing templates intact');
run('state.foeLibrary=[]');assert(run('validate(state).foeLibrary.length')===0,'removed entries are not re-added on the next load');
console.log('Foe library and numbering checks passed.');
`;
(async()=>{
 for(const name of ['dm-companion-v3.html']){
  console.log('CHECKING:',name);const html=fs.readFileSync(path.join(__dirname,'../outputs',name),'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  new vm.Script(script);await vm.runInNewContext('(async()=>{'+bootstrap(html)+tests+'})()',{...runtime,script,structuredClone});
 }
})().catch(error=>{console.error(error);process.exitCode=1});
