import assert from 'node:assert/strict';
const origin='http://127.0.0.1:5173';
async function visitor(){const r=await fetch(origin+'/api/session',{method:'POST',headers:{Origin:origin}});assert.equal(r.status,200);const cookie=r.headers.get('set-cookie');assert.match(cookie,/HttpOnly/);assert.match(cookie,/SameSite=Lax/);return cookie.split(';')[0]}
async function state(cookie){return (await fetch(origin+'/api/state',{headers:{Cookie:cookie}})).json()}
async function action(cookie,body){const r=await fetch(origin+'/api/state',{method:'POST',headers:{Origin:origin,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(body)});return {status:r.status,value:await r.json()}}
const cookies=await Promise.all([visitor(),visitor(),visitor(),visitor()]);const users=await Promise.all(cookies.map(state));assert.equal(new Set(users.map(u=>u.user)).size,4);assert(users.every(u=>u.user.startsWith('guest_')));
for(let i=0;i<4;i++)assert.equal((await action(cookies[i],{action:'profile',name:'本機訪客'+i,animal:'bear'})).status,200);
const created=await action(cookies[0],{action:'create',name:'免登入測試'});assert.equal(created.status,200);const code=created.value.invite;
try{
 assert.equal((await action(cookies[1],{action:'join',code})).status,200);
 assert.equal((await action(cookies[2],{action:'join',code})).status,200);
 assert.equal((await action(cookies[3],{action:'join',code})).status,409);
 assert.equal((await state(cookies[1])).members.length,3);
 const meal={action:'save',date:'2026-11-30',type:'午餐',items:[{name:'雞胸肉',grams:100,kcal:165,protein:31,carbs:0,fat:3.6,fiber:0,group:'protein'}],photos:[]};
 assert.equal((await action(cookies[0],meal)).status,200);
 const saved=(await state(cookies[0])).meals[0];
 assert.equal((await action(cookies[1],{...meal,id:saved.id})).status,403);
 assert.equal((await action(cookies[1],{action:'delete',id:saved.id})).status,404);
 assert.equal((await action(cookies[0],{action:'delete',id:saved.id})).status,200);
 assert.equal((await state(cookies[3])).room,null);
 assert.equal((await state('forest_visitor='+'a'.repeat(64))).signedIn,false);
 const badOrigin=await fetch(origin+'/api/session',{method:'POST',headers:{Origin:'https://other.invalid'}});assert.equal(badOrigin.status,403);
 const repeat=await fetch(origin+'/api/session',{method:'POST',headers:{Origin:origin,Cookie:cookies[0]}});assert.equal(repeat.headers.get('set-cookie'),null);assert.equal((await state(cookies[0])).user,users[0].user);
 assert.equal((await action(cookies[1],{action:'rename',name:'unauthorized'})).status,403);
 console.log('PASS: anonymous sessions, cookie protection, stable identity, room code join, three-member capacity, isolation, invalid token, CSRF and owner permissions');
}finally{for(const c of cookies.slice(0,3))await action(c,{action:'leave'})}
