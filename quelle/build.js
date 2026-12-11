const fs=require('fs');const crypto=require('crypto');
const d1=require(__dirname+'/data1.js'),d2=require(__dirname+'/data2.js'),d3=require(__dirname+'/data3.js');
const h=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,8);
const items=d2.items.map(it=>({id:it.t+'-'+h(it.tp+(it.q||it.x)),...it}));
const ids=new Set();for(const it of items){if(ids.has(it.id))throw 'dup '+it.id;ids.add(it.id);}
const tps=new Set(d1.topics.map(t=>t.id));
for(const it of items){if(!tps.has(it.tp))throw 'topic '+it.tp; if(it.t==='mc'&&it.o.length<3)throw 'mc '+it.q;}
for(const c of d3.sim.cases)for(const s of c.steps){if(!tps.has(s.tp))throw 'tp '+s.tp;}
const course={...d1,items,sim:d3.sim};
fs.writeFileSync(__dirname+'/course.json',JSON.stringify(course));
const cnt={};for(const it of items)cnt[it.t]=(cnt[it.t]||0)+1;
console.log(cnt,'cases',d3.sim.cases.length,'steps',d3.sim.cases.reduce((a,c)=>a+c.steps.length,0),'obj',d3.sim.objections.length,'fach',d3.sim.fach.length,'bytes',fs.statSync(__dirname+'/course.json').size);
if(fs.existsSync(__dirname+'/app.html')){const html=fs.readFileSync(__dirname+'/app.html','utf8').replace('/*COURSE*/',()=>JSON.stringify(course).replace(/</g,'\\u003c'));fs.writeFileSync(__dirname+'/../index.html',html);console.log('index.html',html.length);}
