#!/usr/bin/env node
import { readFileSync } from "node:fs";
function diffSchemas(before, after) {
  function index(schema, section, key) {
    if (!Array.isArray(schema[section]) || !schema[section].length) throw new Error("Missing "+section);
    const map = new Map();
    for (const entry of schema[section]) {
      if (!entry || typeof entry[key] !== "string" || !entry[key] || !/^-?\d+$/.test(String(entry.id)) || !Array.isArray(entry.params) || typeof entry.type !== "string") throw new Error("Invalid "+section+" entry");
      if (map.has(entry[key])) throw new Error("Duplicate "+entry[key]);
      const id = BigInt(entry.id);
      if (id < -2147483648n || id > 4294967295n) throw new Error("Invalid TL ID");
      map.set(entry[key], JSON.stringify([String(BigInt.asUintN(32,id)),entry.params.map(p=>[p.name,p.type]),entry.type]));
    }
    return map;
  }
  function compare(section,key) {
    const a=index(before,section,key), b=index(after,section,key);
    return {before:a.size,after:b.size,added:[...b.keys()].filter(n=>!a.has(n)).sort(),removed:[...a.keys()].filter(n=>!b.has(n)).sort(),changed:[...a.keys()].filter(n=>b.has(n)&&a.get(n)!==b.get(n)).sort()};
  }
  return {methods:compare("methods","method"),constructors:compare("constructors","predicate")};
}
function selfTest() {
  const mk=(id,params=[])=>({methods:[{method:"sample.rpc",id,params,type:"Bool"}],constructors:[{predicate:"sample",id:"1",params:[],type:"Sample"}]});
  const check=(ok)=>{if(!ok)throw new Error("self-test failed")};
  check(diffSchemas(mk("-1"),mk("4294967295")).methods.changed.length===0);
  check(diffSchemas(mk("1"),mk("2")).methods.changed[0]==="sample.rpc");
  const p=[{name:"a",type:"int"},{name:"b",type:"long"}];
  check(diffSchemas(mk("1",p),mk("1",[...p].reverse())).methods.changed.length===1);
  const a=mk("1"), b=mk("1"); b.methods.push({method:"sample.new",id:"3",params:[],type:"Bool"});
  check(diffSchemas(a,b).methods.added[0]==="sample.new");
  check(diffSchemas(b,a).methods.removed[0]==="sample.new");
  for (const invalid of [{}, {...a,methods:[...a.methods,...a.methods]},mk("4294967296")]) {
    let rejected=false;try{diffSchemas(a,invalid)}catch{rejected=true}check(rejected);
  }
}
if (process.argv.length === 3 && process.argv[2] === "--self-test") {
  selfTest(); console.log("PASS: 8 schema checks");
} else if (process.argv.length === 4) {
  console.log(JSON.stringify(diffSchemas(...process.argv.slice(2).map(p=>JSON.parse(readFileSync(p,"utf8")))),null,2));
} else {
  console.error("Usage: node scripts/schema_diff.mjs OLD.json NEW.json | --self-test");
  process.exitCode=2;
}
