import {db,userFromContext,json} from './_db.mjs';
function admin(u){return u && (u.roles.includes('admin')||u.roles.includes('administrator'))}
export default async (req,context)=>{
 const u=userFromContext(context); if(!admin(u)) return json({error:'Administrator access required'},403);
 const c=db();
 if(req.method==='GET'){const r=await c.query(`select p.id,m.display_name,m.email,p.vip_level,p.amount,p.ecocash_reference,p.status,p.submitted_at,p.reviewed_at,p.reviewer_note from payments p join members m on m.id=p.member_id order by p.submitted_at desc`);return json({payments:r.rows});}
 if(req.method==='POST'){
  const {id,status,note}=await req.json(); if(!['approved','rejected'].includes(status)) return json({error:'Invalid status'},400);
  await c.query('update payments set status=$1,reviewed_at=now(),reviewer_note=$2 where id=$3',[status,note||'',id]);
  return json({ok:true});
 }
 return json({error:'Method not allowed'},405);
};
