import assert from 'node:assert/strict';
const base='http://127.0.0.1:5173';
const headers={'Content-Type':'application/json',Origin:base,Cookie:'__sites_local_auth=1'};
const call=async body=>{const r=await fetch(base+'/api/state',{method:'POST',headers,body:JSON.stringify(body)});return {status:r.status,data:await r.json()}};
let r=await fetch(base+'/api/state');assert.equal((await r.json()).signedIn,false);
r=await call({action:'profile',name:'本機驗證小熊',animal:'bear'});assert.equal(r.status,200);
r=await call({action:'create',name:'本機驗證房間'});assert.equal(r.status,200);assert.equal(r.data.invite.length,12);
try{
 const s=await (await fetch(base+'/api/state',{headers})).json();assert.equal(s.members.length,1);assert.equal(s.room.name,'本機驗證房間');
 const food={name:'雞胸肉',grams:100,kcal:165,protein:31,carbs:0,fat:3.6,fiber:0,group:'protein'};
 r=await call({action:'save',date:'2026-11-30',type:'午餐',items:[food],photos:[]});assert.equal(r.status,200);
 const after=await (await fetch(base+'/api/state',{headers})).json();const meal=after.meals[0];assert.equal(meal.items[0].protein,31);
 r=await call({action:'complete',date:'2026-11-30'});assert.equal(r.status,400);
 r=await call({action:'save',id:'does-not-belong-to-me',date:'2026-11-30',type:'午餐',items:[food],photos:[]});assert.equal(r.status,403);
 r=await call({action:'save',date:'2026-11-30',type:'午餐',items:[{...food,kcal:-1}],photos:[]});assert.equal(r.status,400);
 r=await call({action:'delete',id:meal.id});assert.equal(r.status,200);
 const ai=await fetch(base+'/api/analyze',{method:'POST',headers,body:JSON.stringify({photos:[],note:''})});assert.equal(ai.status,503);
 console.log('PASS: authentication, profile, room creation, persisted meal, incomplete-day exclusion, ownership, invalid nutrients, delete, AI-unconfigured response');
}finally{await call({action:'leave'})}
