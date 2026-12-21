import { createClient } from "npm:@supabase/supabase-js@2.120.1";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Método não permitido."},405);
 try{
  const authHeader=req.headers.get("Authorization")??"";
  const token=authHeader.replace(/^Bearer\\s+/i,"");
  if(!token)return reply({error:"Inicie sessão para utilizar o Consultor."},401);
  const url=Deno.env.get("SUPABASE_URL")??"";
  let anon=Deno.env.get("SUPABASE_ANON_KEY")??Deno.env.get("SUPABASE_PUBLISHABLE_KEY")??"";if(!anon){try{const names=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")??"{}");const envName=names.default;if(envName)anon=Deno.env.get(envName)??""}catch{}}
  const key=Deno.env.get("GEMINI_API_KEY")??"";
  const model=Deno.env.get("GEMINI_MODEL")??"gemini-3.5-flash-lite";
  if(!url||!anon)return reply({error:"Configuração do serviço indisponível."},503);
  if(!key)return reply({error:"O Consultor ainda não foi configurado pelo administrador."},503);
  const client=createClient(url,anon,{global:{headers:{Authorization:`Bearer ${token}`}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:auth,error:authError}=await client.auth.getUser(token);
  if(authError||!auth.user)return reply({error:"Sessão inválida. Entre novamente."},401);
  const since=new Date(Date.now()-86400000).toISOString();
  const {count,error:countError}=await client.from("ai_requests").select("id",{count:"exact",head:true}).eq("owner_id",auth.user.id).gte("created_at",since);
  if(countError)throw countError;
  if((count??0)>=8)return reply({error:"Atingiu o limite de 8 análises em 24 horas. Volte amanhã."},429);
  const body=await req.json();const payload=body?.payload;
  if(!payload||typeof payload!=="object")return reply({error:"Dados do negócio em falta."},400);
  const data=JSON.stringify(payload);if(data.length>18000)return reply({error:"O conjunto de dados é demasiado extenso."},413);
  const {error:usageError}=await client.from("ai_requests").insert({owner_id:auth.user.id});if(usageError)throw usageError;
  const prompt=["És o Consultor LucroPro, especialista em gestão de micro e pequenas empresas em Angola.","Responde em português de Angola, com frases claras, sem jargão sem explicação.","Usa exclusivamente os dados fornecidos. Não inventes, não alteres nem recalcules indicadores. Se faltar informação, identifica-a e faz no máximo 3 perguntas.","Não prometas ganhos e não dês aconselhamento jurídico ou fiscal definitivo.","Estrutura como memorando: 1) RAIO-X; 2) DIAGNÓSTICO (termo técnico e explicação simples); 3) PLANO DE HOJE (até 3 acções); 4) PLANO DOS PRÓXIMOS 7 DIAS (até 5 acções); 5) RISCOS (até 3); 6) DADOS EM FALTA.","Segue o método: O que precisam? O que usam hoje? O que poderia ser melhor?","Dados do negócio (JSON):",data].join("\\n\\n");
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:.25,maxOutputTokens:2200}})});
  const result=await response.json();if(!response.ok)return reply({error:result?.error?.message??"O serviço de IA não respondeu."},response.status===429?429:502);
  const text=result?.candidates?.[0]?.content?.parts?.map((part:{text?:string})=>part.text??"").join("\\n").trim();
  if(!text)return reply({error:"O Consultor não recebeu uma resposta válida. Tente novamente."},502);
  return reply({text,remaining:Math.max(0,7-(count??0))});
 }catch(error){console.error("lucropro-consultor:",error);return reply({error:"Não foi possível concluir a análise. Verifique a ligação e tente novamente."},500)}
});
