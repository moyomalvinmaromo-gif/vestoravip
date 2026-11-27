import {db,userFromContext,json} from './_db.mjs';
const prices={'VIP 1':5,'VIP 2':10,'VIP 3':20,'VIP 4':30,'VIP 5':50};
export default async (req,context)=>{
 if(req.method!=='POST') return json({error:'Method not allowed'},405);
 const user=userFromContext(context); if(!user) return json({error:'Please sign in first'},401);
 try{
  const {vipLevel,reference,displayName}=await req.json();
  if(!prices[vipLevel]||!reference?.trim()) return json({error:'VIP level and EcoCash reference are required'},400);
  const c=db();
  await c.query(`insert into members(netlify_user_id,email,display_name) values($1,$2,$3) on conflict(netlify_user_id) do update set email=excluded.email,display_name=excluded.display_name`,[user.id,user.email,displayName||'']);
  const m=await c.query('select id from members where netlify_user_id=$1',[user.id]);
  await c.query('insert into payments(member_id,vip_level,amount,ecocash_reference) values($1,$2,$3,$4)',[m.rows[0].id,vipLevel,prices[vipLevel],reference.trim()]);
  return json({ok:true,status:'pending'});
 }catch(e){ if(e.code==='23505') return json({error:'That EcoCash reference has already been submitted.'},409); console.error(e); return json({error:'Could not submit payment'},500); }
};
