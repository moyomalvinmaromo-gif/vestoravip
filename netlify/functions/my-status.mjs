import {db,userFromContext,json} from './_db.mjs';
export default async (_req,context)=>{
 const user=userFromContext(context); if(!user) return json({error:'Not signed in'},401);
 const r=await db().query(`select vip_level,amount,ecocash_reference,status,submitted_at,reviewed_at,reviewer_note from payments p join members m on m.id=p.member_id where m.netlify_user_id=$1 order by p.submitted_at desc`,[user.id]);
 return json({payments:r.rows});
};
