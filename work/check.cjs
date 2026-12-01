const elements=new Map();
function el(id){if(!elements.has(id))elements.set(id,{value:'',textContent:'',innerHTML:'',disabled:false,files:[],classList:{add(){},remove(){},toggle(){}},showModal(){},close(){},focus(){},click(){this.clicked=true},remove(){},reset(){},addEventListener(){},querySelector(){return {textContent:''}}});return elements.get(id)}
const storage=new Map();let downloads=[];const notices=[];
class MockSpeech{constructor(){this.processLocally=false}static async available(){return 'available'}static async install(){return true}start(){this.onstart?.()}abort(){this.aborted=true}}
const context={console,Date,Math,JSON,Number,String,Array,Set,Error,Blob,setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('query'),createElement:()=>({click(){downloads.push(this.download)},remove(){}}),body:{appendChild(){}}},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},confirm:()=>true,window:{addEventListener(){},SpeechRecognition:MockSpeech}};
vm.createContext(context);vm.runInContext(script,context);
const run=code=>vm.runInContext(code,context);
function assert(ok,name){if(!ok)throw Error('FAIL: '+name);console.log('PASS: '+name)}
const initial=JSON.parse(run('JSON.stringify({format:"session-keeper",version:1,savedAt:new Date().toISOString(),data:state})'));
assert(run('state.sessions.length')===1,'initial campaign and session');
