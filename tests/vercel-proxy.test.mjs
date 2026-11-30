import test from 'node:test';
import assert from 'node:assert/strict';
import {GET,POST} from '../vercel/app/api/[...path]/route.ts';
const context=path=>({params:Promise.resolve({path:[path]})});
test('Vercel proxy validates writes and forwards only the visitor session',async()=>{
 const original=globalThis.fetch;let observed;
 globalThis.fetch=async(url,options)=>{observed={url:String(url),options};return new Response(JSON.stringify({ok:true}),{headers:{'Content-Type':'application/json','Set-Cookie':'forest_visitor='+'b'.repeat(64)+'; Path=/; HttpOnly; SameSite=Lax; Secure; Domain=example.com'}})};
 try{
 const wrong=await POST(new Request('https://forest.vercel.app/api/state',{method:'POST',headers:{Origin:'https://evil.invalid'},body:'{}'}),context('state'));assert.equal(wrong.status,403);
 const unknown=await GET(new Request('https://forest.vercel.app/api/secret'),context('secret'));assert.equal(unknown.status,404);
 const r=await POST(new Request('https://forest.vercel.app/api/session',{method:'POST',headers:{Origin:'https://forest.vercel.app',Cookie:'forest_visitor='+'a'.repeat(64)+'; chatgpt_cookie=private','Content-Type':'application/json'},body:'{}'}),context('session'));
 assert.equal(r.status,200);assert.equal(observed.options.headers.get('cookie'),'forest_visitor='+'a'.repeat(64));assert.equal(observed.options.headers.get('origin'),'https://forest-table-three-friends.ix31asd.chatgpt.site');assert(!r.headers.get('set-cookie').includes('Domain='));assert(r.headers.get('set-cookie').includes('HttpOnly'));assert.equal(r.headers.get('cache-control'),'private, no-store');
 const photo=await GET(new Request('https://forest.vercel.app/api/photo?key=abc'),context('photo'));assert.equal(photo.status,200);assert.equal(observed.url,'https://forest-table-three-friends.ix31asd.chatgpt.site/api/photo?key=abc');
 console.log('Proxy: write-origin, path allowlist, visitor-only cookies, host-only cookie, query forwarding verified');
 }finally{globalThis.fetch=original}
});
