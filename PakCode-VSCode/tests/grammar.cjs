const fs=require("fs"),tm=require("vscode-textmate"),onig=require("vscode-oniguruma"),assert=require("node:assert/strict");
const grammarFile="syntaxes/pakcode.tmLanguage.json";
(async()=>{
const wasm=fs.readFileSync(require.resolve("vscode-oniguruma/release/onig.wasm"));
await onig.loadWASM(wasm.buffer.slice(wasm.byteOffset,wasm.byteOffset+wasm.byteLength));
const reg=new tm.Registry({onigLib:Promise.resolve({createOnigScanner:p=>new onig.OnigScanner(p),createOnigString:s=>new onig.OnigString(s)}),loadGrammar:async()=>tm.parseRawGrammar(fs.readFileSync(grammarFile,'utf8'),grammarFile)});
const g=await reg.loadGrammar("source.pakcode");
function scopes(s){const {tokens,ruleStack}=g.tokenizeLine(s,tm.INITIAL);return tokens.map(t=>[s.slice(t.startIndex,t.endIndex),t.scopes.at(-1)])}
let tests=0;
function verify(s,expect){const toks=scopes(s);for(const [txt,scope] of Object.entries(expect)){
assert(toks.some(([t,x])=>t===txt&&x.includes(scope)),JSON.stringify({s,txt,scope,toks}));tests++;
}}
verify('pub func calc(age: i64) -> bool { give age >= 20; }',{pub:'modifier',func:'storage.type.function',calc:'entity.name.function',age:'variable.parameter',i64:'support.type',bool:'support.type',give:'control','20':'numeric', '>=':'operator'});
verify('make mut ref1 = &mut name; say(f"Hello {ref1} {{x}}"); // TODO',{make:'storage.type',mut:'modifier',ref1:'declaration','&':'operator',say:'builtin',f:'modifier',TODO:'todo','{{':'escape','}}':'escape'});
verify('say(f"Salam {name} {age}!");',{name:'interpolation',age:'interpolation'});
verify('make age = get("Age? ").type::<i64>();',{get:'builtin',type:'method',i64:'support.type'});
verify('for i in 1..=4 { skip }',{'1':'numeric','..=':'range','4':'numeric','skip':'control'});
verify('use random import Random as rn; add hello import check;', {use:'import',random:'namespace',import:'import',as:'import',hello:'namespace'});
verify('make a = HashMap::new().type(i64, String);', {HashMap:'support.type',new:'function.call',type:'method'});
verify('ui::window("Test", 300, 420); w.add(label("Ok"));',{ui:'namespace',window:'builtin',add:'method',label:'builtin'});
verify('let s = r##"a // b " raw"##; say(s);',{say:'builtin','a // b " raw':'string.quoted.double.raw'});
verify("func first<'a>(s:&'a str) -> &'a str { give s; }",{"'a":'lifetime',give:'control'});
verify('/* out /* in */ again */ say(true);',{say:'builtin',true:'constant.language'});
let files=process.argv.slice(2);
let count=0;for(const path of files){let stack=tm.INITIAL;for(const line of fs.readFileSync(path,'utf8').split('\n')){
const res=g.tokenizeLine(line,stack,500);assert(!res.stoppedEarly,path);stack=res.ruleStack;count++;
}assert.equal(stack.depth,1,path+' '+stack.toString())}
console.log({tests,files:files.length,lines:count});
})().catch(e=>{console.error(e);process.exit(1)})
