import {cookies} from 'next/headers';
import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../app/chatgpt-auth';
export const SESSION_COOKIE='forest_visitor';
export async function digestToken(token:string){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))].map(x=>x.toString(16).padStart(2,'0')).join('');}
export async function getVisitor(){const token=(await cookies()).get(SESSION_COOKIE)?.value;if(token&&/^[a-f0-9]{64}$/.test(token)){const row:any=await env.DB!.prepare('SELECT user FROM visitor_sessions WHERE token=? AND expires>?').bind(await digestToken(token),new Date().toISOString()).first();if(row)return {userId:row.user};}const existing=await getChatGPTUser();return existing?{userId:existing.userId}:null;}
