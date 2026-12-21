import { createClient } from "npm:@supabase/supabase-js@2.120.1";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
const fmt=(value:number)=>new Intl.NumberFormat("pt-AO",{maximumFractionDigits:0}).format(Number.isFinite(value)?value:0)+" Kz";
function localConsult(payload:any){
 const m=payload?.indicadores??{};
 const sales=Number(m.sales)||0, cost=Number(m.cost)||0, losses=Number(m.loss)||0;
 const fixed=Number(m.fixedExpenses)||0, profit=Number(m.profit)||0;
 const margin=Number(m.margin)||0, stock=Number(m.stock)||0;
 const goal=Number(payload?.meta)||0;
 const lines=[
  "LUCROPRO — CONSULTOR AUTOMÁTICO (MODO SEM IA GENERATIVA)",
  "Esta análise foi produzida por regras financeiras locais porque a chave Gemini ainda não está configurada. Não é uma resposta de IA generativa.",
  "",
  "1) RAIO-X",
  "Vendas registadas: "+fmt(sales)+". Custos: "+fmt(cost)+". Perdas: "+fmt(losses)+". Despesas fixas: "+fmt(fixed)+".",
  "Resultado estimado: "+fmt(profit)+". Margem líquida registada: "+(margin*100).toFixed(1)+"%. Stock registado: "+fmt(stock)+"."
 ];
 if(sales<=0) lines.push("Ainda não existem vendas suficientes para avaliar a rentabilidade. Comece por registar todas as vendas e compras.");
 else if(profit>0) lines.push("Os registos mostram resultado positivo. Confirme se todas as despesas, retiradas pessoais e perdas foram registadas antes de considerar este valor como lucro disponível.");
 else if(profit<0) lines.push("Os registos mostram resultado negativo. Os custos, perdas e despesas estão a consumir mais do que as vendas geram.");
 else lines.push("O negócio está no ponto de equilíbrio aproximado nos dados registados, sem margem para absorver despesas inesperadas.");
 lines.push("","2) DIAGNÓSTICO");
 if(sales>0&&cost+losses>sales) lines.push("Os custos e perdas representam "+(((cost+losses)/sales)*100).toFixed(1)+"% das vendas. Reveja preços de compra, desperdício, descontos e preço de venda.");
 if(m.breakEven!==null&&m.breakEven!==undefined&&Number.isFinite(Number(m.breakEven))) lines.push("Ponto de equilíbrio estimado: "+fmt(Number(m.breakEven))+" em vendas, usando a margem de contribuição registada.");
 if(!payload?.empresa?.description) lines.push("Falta descrever a actividade do negócio, o que limita a análise comercial.");
 lines.push("","3) PLANO DE HOJE",
  "• Registe cada entrada e saída de dinheiro, sem misturar despesas pessoais e empresariais.",
  "• Compare o preço de venda com o custo real por produto ou serviço, incluindo perdas.",
  "• Confira o caixa físico e o stock e corrija diferenças antes de novas compras.",
  "","4) PRÓXIMOS 7 DIAS",
  "• Faça o fecho diário do caixa e um resumo semanal de vendas, custos e resultado.",
  "• Identifique os 3 produtos ou serviços com melhor margem e os 3 com pior margem.",
  "• Defina um limite de compras baseado nas vendas e no stock existente."
 );
 if(goal>0) lines.push("• Meta financeira indicada: "+fmt(goal)+". Transforme-a num objectivo semanal e acompanhe o progresso.");
 lines.push("","5) RISCOS",
  "• Dados incompletos podem fazer o resultado parecer melhor ou pior do que é.",
  "• Comprar stock sem previsão de saída pode prender dinheiro necessário para despesas.",
  "• Um resultado positivo não significa necessariamente que exista dinheiro disponível no caixa.",
  "","6) DADOS EM FALTA",
  "Registe datas e categorias nas operações, custos unitários, despesas fixas completas, retiradas pessoais e prazo da meta para obter uma análise mais precisa."
 );
 return lines.join("\n");
}

Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Método não permitido."},405);
 try{
  const authHeader=req.headers.get("Authorization")??"";
  const token=authHeader.replace(/^Bearer\s+/i,"");
  if(!token)return reply({error:"Inicie sessão para utilizar o Consultor."},401);
  const url=Deno.env.get("SUPABASE_URL")??"";
  let anon=Deno.env.get("SUPABASE_ANON_KEY")??Deno.env.get("SUPABASE_PUBLISHABLE_KEY")??"";if(!anon){try{const names=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")??"{}");const envName=names.default;if(envName)anon=Deno.env.get(envName)??""}catch{}}
  const key=Deno.env.get("GEMINI_API_KEY")??"";
  const model=Deno.env.get("GEMINI_MODEL")??"gemini-3.5-flash-lite";
  if(!url||!anon)return reply({error:"Configuração do serviço indisponível."},503);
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
  if(!key){const {error:usageError}=await client.from("ai_requests").insert({owner_id:auth.user.id});if(usageError)throw usageError;return reply({text:localConsult(payload),mode:"local",remaining:Math.max(0,7-(count??0))})}
  const {error:usageError}=await client.from("ai_requests").insert({owner_id:auth.user.id});if(usageError)throw usageError;
  const prompt=["És o Consultor LucroPro, especialista em gestão de micro e pequenas empresas em Angola.","Responde em português de Angola, com frases claras, sem jargão sem explicação.","Usa exclusivamente os dados fornecidos. Não inventes, não alteres nem recalcules indicadores. Se faltar informação, identifica-a e faz no máximo 3 perguntas.","Não prometas ganhos e não dês aconselhamento jurídico ou fiscal definitivo.","Estrutura como memorando: 1) RAIO-X; 2) DIAGNÓSTICO (termo técnico e explicação simples); 3) PLANO DE HOJE (até 3 acções); 4) PLANO DOS PRÓXIMOS 7 DIAS (até 5 acções); 5) RISCOS (até 3); 6) DADOS EM FALTA.","Segue o método: O que precisam? O que usam hoje? O que poderia ser melhor?","Dados do negócio (JSON):",data].join("\n\n");
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:.25,maxOutputTokens:2200}})});
  const result=await response.json();if(!response.ok)return reply({error:result?.error?.message??"O serviço de IA não respondeu."},response.status===429?429:502);
  const text=result?.candidates?.[0]?.content?.parts?.map((part:{text?:string})=>part.text??"").join("\n").trim();
  if(!text)return reply({error:"O Consultor não recebeu uma resposta válida. Tente novamente."},502);
  return reply({text,remaining:Math.max(0,7-(count??0))});
 }catch(error){console.error("lucropro-consultor:",error);return reply({error:"Não foi possível concluir a análise. Verifique a ligação e tente novamente."},500)}
});
