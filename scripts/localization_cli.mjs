import {mkdirSync, readFileSync, writeFileSync, existsSync, renameSync} from 'node:fs';
import {resolve} from 'node:path';
import {auditPack, compileContent, compileRuntimePack, contentCatalog, coverageFor, fingerprint, targetLocales} from './localization_catalog.mjs';
const [command, arg, output] = process.argv.slice(2);
const read = path => JSON.parse(readFileSync(path,'utf8'));
const save = (path,data) => writeFileSync(path,JSON.stringify(data,null,2)+'\n');
const byLocale = locale => resolve('localization/drafts',locale+'.json');
switch(command){
  case 'export': {
    if(!arg) throw Error('Usage: export <output.json>');
    save(arg,{version:1,sha256:fingerprint(contentCatalog),rows:contentCatalog});
    console.log(contentCatalog.length+' content fields exported');
    break;
  }
  case 'template': {
    if(!targetLocales.includes(arg)||!output) throw Error('Usage: template <locale> <output.json>');
    // Never seed entries with English copies; absent means untranslated.
    save(output,{version:1,locale:arg,entries:{}});
    break;
  }
  case 'audit': {
    const strict=arg==='--strict';
    const summary=[];
    for(const locale of targetLocales){
      const path=byLocale(locale);
      const pack=existsSync(path)?read(path):{version:1,locale,entries:{}};
      if(pack.locale!==locale) throw Error('Locale mismatch: '+path);
      const a=auditPack(pack);
      summary.push({locale,required:a.required,valid:a.valid.length,missing:a.missing.length,invalid:a.invalid.length,stale:a.stale.length,unknown:a.unknown.length,complete:a.complete});
    }
    console.table(summary);
    if(strict && summary.some(x=>!x.complete)) process.exitCode=1;
    break;
  }
  case 'coverage': {
    const result=targetLocales.map(locale=>coverageFor(read(byLocale(locale))));
    console.table(result.map(x=>({locale:x.locale,...Object.fromEntries(x.levels.map(l=>[l.level,l.lessonsComplete+'/'+l.lessonsTotal])),valid:x.valid,required:x.required,missing:x.missing,errors:x.invalid+x.stale+x.unknown})));
    if(arg)save(arg,result);
    break;
  }
  case 'batches': {
    if(!targetLocales.includes(arg)||!output) throw Error('Usage: batches <locale> <directory>');
    const pack=existsSync(byLocale(arg))?read(byLocale(arg)):{version:1,locale:arg,entries:{}};
    if(pack.locale!==arg) throw Error('Locale mismatch');
    const audit=auditPack(pack);
    const done=new Set(audit.valid);
    let batch=[],count=0;
    mkdirSync(output,{recursive:true});
    const flush=()=>{
      if(!batch.length)return;
      const path=resolve(output,String(++count).padStart(3,'0')+'.json');
      if(existsSync(path))throw Error('Batch output already exists: '+path);
      save(path,{version:1,locale:arg,sourceFingerprint:fingerprint(contentCatalog),rows:batch});
      batch=[];
    };
    // Keep every lesson/question group in the same batch where practical.
    const groups=new Map();
    for(const row of contentCatalog){
      if(done.has(row.key))continue;
      const group=row.key.split('.').slice(0,2).join('.');
      if(!groups.has(group))groups.set(group,[]);
      groups.get(group).push(row);
    }
    for(const group of groups.values()){
      if(batch.length && batch.length+group.length>160)flush();
      batch.push(...group);
    }
    flush();
    console.log(count+' batches of missing/invalid content exported for '+arg);
    break;
  }
  case 'merge': {
    // A translated batch uses the same pack schema. Never overwrite a valid
    // entry with different text silently; use an explicit reviewed edit.
    if(!targetLocales.includes(arg)||!output) throw Error('Usage: merge <locale> <translated-batch.json>');
    const path=byLocale(arg), incoming=read(output);
    const existing=existsSync(path)?read(path):{version:1,locale:arg,entries:{}};
    if(existing.locale!==arg||incoming.locale!==arg) throw Error('Locale mismatch');
    const audit=auditPack(incoming);
    if(!audit.valid.length||audit.invalid.length||audit.stale.length||audit.unknown.length)
      throw Error('Invalid translated batch');
    const good=new Set(auditPack(existing).valid);
    for(const key of audit.valid){
      if(good.has(key)&&JSON.stringify(existing.entries[key])!==JSON.stringify(incoming.entries[key]))
        throw Error('Conflicting reviewed entry: '+key);
      existing.entries[key]=incoming.entries[key];
    }
    save(path+'.tmp',existing);renameSync(path+'.tmp',path);
    console.log(audit.valid.length+' batch entries merged for '+arg);
    break;
  }
  case 'compile': {
    if(!targetLocales.includes(arg)||!output) throw Error('Usage: compile <locale> <output.json>');
    const pack=read(byLocale(arg));
    if(pack.locale!==arg) throw Error('Locale mismatch');
    const compiled=compileContent(pack);
    save(output,compiled);
    break;
  }
  case 'runtime': {
    // Check all source packs before creating any release assets.
    const packs=targetLocales.map(locale=>{
      const pack=read(byLocale(locale));
      if(pack.locale!==locale) throw Error('Locale mismatch: '+locale);
      return compileRuntimePack(pack);
    });
    const dir=resolve(arg||'localization/runtime');
    mkdirSync(dir,{recursive:true});
    for(const pack of packs){
      const file=resolve(dir,pack.locale+'.json');
      writeFileSync(file+'.tmp',JSON.stringify(pack)+'\n');
      renameSync(file+'.tmp',file);
    }
    console.log(packs.length+' runtime content packs compiled');
    break;
  }
  default: throw Error('Commands: export, template, audit, coverage, batches, merge, compile, runtime');
}
