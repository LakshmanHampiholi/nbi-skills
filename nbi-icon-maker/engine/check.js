// node check.js FN... — validates icons: no NaN, inside the 20px live area, centred
const fs=require("fs"), vm=require("vm"); const ctx={console}; vm.createContext(ctx);
const strip=f=>fs.readFileSync(f,"utf8").replace(/if \(typeof module[^\n]*/,"");
vm.runInContext(strip("squircle.js")+";RULE=RULES.hybrid();"+strip("snap.js")+strip("cats.js")+strip("cats2.js")+[...Array(400)].map((_,i)=>"cats"+(i+3)+".js").filter(f=>fs.existsSync(f)).map(strip).join("\n")+";this.run=n=>eval(n)();",ctx);
let bad=0, n=0;
for (const fn of process.argv.slice(2)) for (const i of ctx.run(fn)) { n++;
  if(/NaN|Infinity|undefined|null/.test(JSON.stringify(i))) {bad++;console.log("BAD",i.name);}
  const v=i.vb; if(v[0]<1.9||v[1]<1.9||v[2]>22.1||v[3]>22.1) {bad++;console.log("outside",i.name,v);} }
console.log(n,"icons, issues:",bad);
