#!/usr/bin/env node
import {readFileSync} from "node:fs";
function verifySums(before,after){
 function index(s){
  const out=new Map();
  for(const l of s.split(/\r?\n/)){if(!l)continue;const m=l.match(/^(\S+) (v\S+) (h1:[A-Za-z0-9+/]{43}=)$/);if(!m)throw Error("Invalid checksum line");const key=m[1]+" "+m[2];if(out.has(key))throw Error("Duplicate checksum: "+key);out.set(key,m[3]);}
  if(!out.size)throw Error("Empty checksum list");
  return out;
 }
 const a=index(before),b=index(after);
 for(const [key,value] of a)if(b.get(key)!==value)throw Error("Existing checksum removed or altered: "+key);
 return [...b.keys()].filter(k=>!a.has(k)).sort();
}
function selfTest(){const a="example.com/a v1.0.0 h1:"+"A".repeat(43)+"=\n",b="example.com/b v1.0.0/go.mod h1:"+"B".repeat(43)+"=\n";if(verifySums(a,a+b).length!==1||verifySums(a,a).length!==0)throw Error("valid fixture failed");for(const v of [b,a.replace("A","C"),a+a,a+"bad\n"]){let rejected=false;try{verifySums(a,v)}catch{rejected=true}if(!rejected)throw Error("invalid fixture accepted")}return 6}
try{
 if(process.argv.length===3&&process.argv[2]==="--self-test")console.log("PASS: "+selfTest()+" checksum fixtures");
 else if(process.argv.length===4)console.log(JSON.stringify({added:verifySums(...process.argv.slice(2).map(p=>readFileSync(p,"utf8")))},null,2));
 else throw Error("Usage: verify_sum_additions.mjs BEFORE AFTER | --self-test");
}catch(e){console.error(e.message);process.exitCode=1;}
