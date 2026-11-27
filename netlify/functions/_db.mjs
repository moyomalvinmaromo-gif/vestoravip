import pg from 'pg';
const { Pool } = pg;
let pool;
export function db(){
  if(!process.env.NETLIFY_DATABASE_URL) throw new Error('NETLIFY_DATABASE_URL is not configured');
  pool ??= new Pool({connectionString:process.env.NETLIFY_DATABASE_URL, ssl:{rejectUnauthorized:false}, max:3});
  return pool;
}
export function userFromContext(context){
  const u=context?.clientContext?.user;
  if(!u?.sub) return null;
  return {id:u.sub,email:u.email||'',roles:u.app_metadata?.roles||[]};
}
export function json(body,status=200){return new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json'}})}
