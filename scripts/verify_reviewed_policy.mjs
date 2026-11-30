#!/usr/bin/env node
import {readFileSync} from "node:fs";
function checkPolicy(candidate, reviewed){
  function index(doc,label){
    if(doc.version!==1||!Array.isArray(doc.entries))throw Error(label+": invalid document");
    const map=new Map();
    for(const e of doc.entries){
      if(typeof e.key!=="string"||!e.key||map.has(e.key)||!e.resolution||typeof e.resolution!=="object")throw Error(label+": invalid/duplicate entry");
      map.set(e.key,e.resolution);
    }
    return map;
  }
  function normalized(value){
    if(Array.isArray(value))return value.map(normalized);
    if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().map(k=>[k,normalized(value[k])]));
    return value;
  }
  const a=index(candidate,"candidate"),b=index(reviewed,"reviewed");
  if(a.size!==b.size)throw Error("Policy key count mismatch");
  let newCount=0;
  for(const [key,res] of a){
    const actual=b.get(key);
    if(!actual||typeof actual.action!=="string"||!actual.action.trim())throw Error("Unresolved obligation: "+key);
    if(res.action){
      if(JSON.stringify(normalized(res))!==JSON.stringify(normalized(actual)))throw Error("Retained policy changed: "+key);
    }else{
      if(typeof actual.note!=="string"||!actual.note.trim())throw Error("Review rationale missing: "+key);
      newCount++;
    }
  }
  return {retained:a.size-newCount,reviewed:newCount};
}
function selfTest(){
  const c={version:1,entries:[{key:"old",resolution:{action:"reject-if-present",note:"old"}},{key:"new",resolution:{action:""}}]};
  const good={version:1,entries:[{key:"old",resolution:{note:"old",action:"reject-if-present"}},{key:"new",resolution:{action:"reject-if-present",note:"Field must not be silently lost"}}]};
  if(checkPolicy(c,good).reviewed!==1)throw Error("Positive fixture failed");
  const variants=[
    {version:1,entries:good.entries.slice(0,1)},
    {version:1,entries:[...good.entries,{key:"extra",resolution:{action:"drop"}}]},
    {version:1,entries:[{key:"old",resolution:{action:"drop",note:"old"}},good.entries[1]]},
    {version:1,entries:[good.entries[0],{key:"new",resolution:{action:""}}]},
    {version:1,entries:[good.entries[0],{key:"new",resolution:{action:"drop"}}]},
    {version:1,entries:[good.entries[0],good.entries[0]]}
  ];
  for(const v of variants){let fail=false;try{checkPolicy(c,v)}catch{fail=true}if(!fail)throw Error("Invalid policy accepted");}
  return 7;
}
try {
  if(process.argv.length===3&&process.argv[2]==="--self-test")console.log("PASS: "+selfTest()+" policy fixtures");
  else if(process.argv.length===4)console.log(JSON.stringify(checkPolicy(...process.argv.slice(2).map(p=>JSON.parse(readFileSync(p,"utf8"))))));
  else throw Error("Usage: verify_reviewed_policy.mjs CANDIDATE REVIEWED | --self-test");
}catch(e){console.error(e.message);process.exitCode=1;}
