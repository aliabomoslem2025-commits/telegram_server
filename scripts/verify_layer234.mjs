#!/usr/bin/env node
import {readFileSync} from "node:fs";
function verifySchema(tl, schema) {
  const layer = [...tl.matchAll(/^\/\/\s*LAYER\s+(\d+)\s*$/gm)];
  if (layer.length !== 1 || layer[0][1] !== "234") throw Error("Expected exactly one Layer 234 marker");
  const sections = {constructors:new Map(),methods:new Map()};
  let current = "constructors";
  for (const original of tl.split(/\r?\n/)) {
    const line=original.split("//")[0].trim();
    if (!line) continue;
    if (line==="---functions---"){current="methods";continue;}
    if (line==="---types---"){current="constructors";continue;}
    const match=line.match(/^([\w.]+)#([a-fA-F0-9]{1,8})\s*(.*?)\s*=\s*(.*?)\s*;$/);
    if(!match) throw Error("Unrecognized TL declaration: "+line.slice(0,100));
    const [,name,id,body,result]=match;
    if(sections[current].has(name)) throw Error("Duplicate TL name: "+name);
    let args=body;
    if(name==="vector"&&current==="constructors"){
      if(body!=="{t:Type} # [ t ]"||result!=="Vector t")throw Error("Unexpected vector declaration");
      args="";
    }else if(body.startsWith("{X:Type} ")){
      if(current!=="methods"||result!=="X"||!/\bquery:!X$/.test(body))throw Error("Unexpected generic declaration: "+name);
      args=body.slice("{X:Type} ".length);
    }
    sections[current].set(name,{id:parseInt(id,16)>>>0,args,result});
  }
  const counts={};
  for(const [section,key] of [["constructors","predicate"],["methods","method"]]){
    if(!Array.isArray(schema[section])||!schema[section].length)throw Error("Missing Android "+section);
    const seen=new Set();
    for(const v of schema[section]){
      const name=v[key], x=sections[section].get(name);
      if(seen.has(name))throw Error("Duplicate Android name: "+name);
      seen.add(name);
      if(!x)throw Error("Missing TL declaration: "+name);
      if(!/^-?\d+$/.test(String(v.id)))throw Error("Invalid Android ID: "+name);
      const id=BigInt(v.id);
      if(id< -2147483648n||id>4294967295n||Number(BigInt.asUintN(32,id))!==x.id)throw Error("ID mismatch: "+name);
      if(!Array.isArray(v.params)||v.params.map(p=>p.name+":"+p.type).join(" ")!==x.args)throw Error("Ordered field mismatch: "+name);
      if(v.type!==x.result)throw Error("Result mismatch: "+name);
    }
    if(seen.size!==sections[section].size)throw Error("Extra TL "+section);
    counts[section]=seen.size;
  }
  return counts;
}
function selfTest(){
 const tl="vector#1cb5c415 {t:Type} # [ t ] = Vector t;\nitem#ffffffff flags:# x:flags.0?long = Item;\n---functions---\ninvoke#1 {X:Type} query:!X = X;\n// LAYER 234\n";
 const data={constructors:[{predicate:"vector",id:"481674261",params:[],type:"Vector t"},{predicate:"item",id:"-1",params:[{name:"flags",type:"#"},{name:"x",type:"flags.0?long"}],type:"Item"}],methods:[{method:"invoke",id:"1",params:[{name:"query",type:"!X"}],type:"X"}]};
 if(verifySchema(tl,data).constructors!==2)throw Error("Positive fixture failed");
 const mutations=[tl.replace("LAYER 234","LAYER 233"),tl.replace("ffffffff","fffffffe"),tl.replace("flags.0?long","flags.1?long"),tl.replace("flags:# x:flags.0?long","x:flags.0?long flags:#"),tl.replace(" = Item;"," = Other;"),tl.replace("{X:Type}","{Y:Type}"),tl.replace("---functions---","other#2 = Other;\n---functions---"),tl.replace("item#ffffffff","unknown#ffffffff"),tl.replace("// LAYER 234","unexpected\n// LAYER 234")];
 for(const candidate of mutations){let rejected=false;try{verifySchema(candidate,data);}catch{rejected=true;}if(!rejected)throw Error("Negative fixture accepted");}
 return 10;
}
try {
  if(process.argv.length===3&&process.argv[2]==="--self-test"){
    console.log("PASS: "+selfTest()+" schema fixtures");
  }else if(process.argv.length===4){
    const counts=verifySchema(readFileSync(process.argv[2],"utf8"),JSON.parse(readFileSync(process.argv[3],"utf8")));
    console.log(JSON.stringify(counts));
  }else{
    throw Error("Usage: verify_layer234.mjs DESKTOP_API.tl ANDROID_234.json | --self-test");
  }
}catch(e){console.error(e.message);process.exitCode=1;}
