// Node 24's bundled Acorn parser is used only in the authoring tool, avoiding
// a dependency in the offline PWA. Run with node --expose-internals.
import {readFileSync,writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {parse}=require('internal/deps/acorn/acorn/dist/acorn');
const output=process.argv[2];
if(!output)throw Error('Usage: node --expose-internals scripts/localization_ui_candidates.mjs <output.json>');
const candidates=[];
for(const file of ['src/app.js','src/more.js','src/exams.js','src/audio.js']){
  const source=readFileSync(file,'utf8');
  const ast=parse(source,{ecmaVersion:'latest',sourceType:'module',locations:true});
  function visit(node){
    if(!node||typeof node!=='object')return;
    let text,kind;
    if(node.type==='Literal'&&typeof node.value==='string'){text=node.value;kind='literal';}
    else if(node.type==='TemplateElement'){text=node.value.cooked??node.value.raw;kind='template-fragment';}
    // Include technical identifiers and HTML fragments in the review list.
    // Never automatically translate raw markup or JS identifiers.
    if(text&&/\p{L}/u.test(text))candidates.push({file,line:node.loc.start.line,column:node.loc.start.column+1,kind,source:text});
    for(const [key,value] of Object.entries(node)){
      if(['loc','start','end','value'].includes(key)&&node.type==='Literal')continue;
      if(Array.isArray(value))value.forEach(visit);
      else if(value&&typeof value==='object'&&value.type)visit(value);
    }
  }
  visit(ast);
}
for(const file of ['index.html','manifest.webmanifest']){
  candidates.push({file,line:1,column:1,kind:'document',source:readFileSync(file,'utf8')});
}
writeFileSync(output,JSON.stringify({version:1,status:'review-required',candidates},null,2)+'\n');
console.log(candidates.length+' UI source candidates exported (manual classification and extraction still required)');
