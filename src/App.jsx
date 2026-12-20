import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Building2, CalendarDays, Clock3, LayoutDashboard, Lightbulb, Menu, Package, Plus, Save, Sparkles, Trash2, Wallet, X } from "lucide-react";

const STORAGE_KEY = "lucropro_v2";
const today = () => new Date().toISOString().slice(0, 10);
const emptyBusiness = { name: "", sector: "Cantina / Mercearia", rent: 0, utilities: 0, salaries: 0, internetOther: 0, profitGoal: 0, employees: 0, openingHours: "08:00–18:00", workingDays: 26 };
const starterState = { business: emptyBusiness, products: [], movements: [] };
const money = n => new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(Number(n) || 0) + " Kz";
const num = v => Math.max(0, Number(v) || 0);
const readState = () => { try { const s = JSON.parse(localStorage.getItem(STORAGE_KEY)); return s ? { ...starterState, ...s, business: { ...emptyBusiness, ...s.business } } : starterState; } catch { return starterState; } };

export default function App() {
  const [data, setData] = useState(readState);
  const [active, setActive] = useState("Visão geral");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showMovement, setShowMovement] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");
  const [aiError, setAiError] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [productForm, setProductForm] = useState({ name: "", price: "", cost: "", stock: "", sold: "", hours: "" });
  const [movementForm, setMovementForm] = useState({ type: "income", category: "Receita de vendas", description: "", amount: "", date: today() });

  const update = next => { setData(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const updateBusiness = (key, value) => update({ ...data, business: { ...data.business, [key]: value } });

  const totals = useMemo(() => {
    const b = data.business;
    const productRevenue = data.products.reduce((s,p)=>s+num(p.price)*num(p.sold),0);
    const productCost = data.products.reduce((s,p)=>s+num(p.cost)*num(p.sold),0);
    const contribution = productRevenue-productCost;
    const fixedProfile = num(b.rent)+num(b.utilities)+num(b.salaries)+num(b.internetOther);
    const income = data.movements.filter(m=>m.type==="income").reduce((s,m)=>s+num(m.amount),0);
    const fixedMovements = data.movements.filter(m=>m.type==="expense"&&m.category==="Custo Fixo").reduce((s,m)=>s+num(m.amount),0);
    const variableMovements = data.movements.filter(m=>m.type==="expense"&&m.category==="Custo Variável / Compra de Stock").reduce((s,m)=>s+num(m.amount),0);
    const personal = data.movements.filter(m=>m.type==="expense"&&m.category==="Despesa Pessoal Misturada").reduce((s,m)=>s+num(m.amount),0);
    const otherExpenses = data.movements.filter(m=>m.type==="expense"&&!["Custo Fixo","Custo Variável / Compra de Stock","Despesa Pessoal Misturada"].includes(m.category)).reduce((s,m)=>s+num(m.amount),0);
    const movementExpenses = fixedMovements+variableMovements+personal+otherExpenses;
    const totalIncome = productRevenue+income;
    const fixedCosts = fixedProfile > 0 ? fixedProfile : fixedMovements;
    const fixedExpenseForProfit = fixedProfile > 0 ? fixedProfile : fixedMovements;
    const net = totalIncome-productCost-fixedExpenseForProfit-personal-otherExpenses; // Stock purchases are cash outflows; COGS is recognised through units sold.
    const hours = data.products.reduce((s,p)=>s+num(p.hours),0);
    const margin = productRevenue>0?contribution/productRevenue:0;
    const dailyBreakEven = margin>0&&num(b.workingDays)>0?fixedCosts/margin/num(b.workingDays):0;
    return {productRevenue,productCost,contribution,fixedProfile,fixedCosts,income,movementExpenses,personal,totalIncome,net,hours,margin,dailyBreakEven,hourly:hours>0?net/(hours*4.33):0};
  },[data]);

  const nav = [["Visão geral",LayoutDashboard],["Minha Empresa",Building2],["Planilha Inteligente",Activity],["Movimentos",Wallet],["Consultor IA",Sparkles]];
  function addProduct(e) {
    e.preventDefault(); if(!productForm.name.trim()) return;
    update({...data,products:[...data.products,{...productForm,id:Date.now(),price:num(productForm.price),cost:num(productForm.cost),stock:num(productForm.stock),sold:num(productForm.sold),hours:num(productForm.hours)}]});
    setProductForm({name:"",price:"",cost:"",stock:"",sold:"",hours:""}); setShowProduct(false);
  }
  function updateProduct(id,key,value) { update({...data,products:data.products.map(p=>p.id===id?{...p,[key]:key==="name"?value:num(value)}:p)}); }
  function addMovement(e) {
    e.preventDefault(); if(!movementForm.description.trim()||num(movementForm.amount)<=0)return;
    update({...data,movements:[{...movementForm,id:Date.now(),amount:num(movementForm.amount)},...data.movements]});
    setMovementForm({type:"income",category:"Receita de vendas",description:"",amount:"",date:today()}); setShowMovement(false);
  }
  function deleteMovement(id) { update({...data,movements:data.movements.filter(m=>m.id!==id)}); }

  async function diagnose() {
    const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || "").trim();
    if(!apiKey){setAiError("A chave Gemini não está configurada. Adicione VITE_GEMINI_API_KEY nos Secrets do GitHub Actions e execute um novo build.");return;}
    setLoadingAI(true);setAiError("");setDiagnosis("");
    const report = {empresa:data.business,produtos:data.products.map(p=>({nome:p.name,preco_venda_kz:p.price,custo_unitario_kz:p.cost,stock_atual:p.stock,unidades_vendidas_periodo:p.sold,horas_semanais:p.hours,margem_contribuicao_unitaria_kz:p.price-p.cost,margem_percentual:p.price>0?((p.price-p.cost)/p.price*100).toFixed(1):0})),movimentos:data.movements,indicadores_calculados:totals,nota:"As unidades vendidas representam o período registado; as horas são estimativas semanais."};
    const prompt = [
      "És um consultor sénior de gestão financeira e operações para micro e pequenas empresas em Angola. Analisa exclusivamente os dados fornecidos. Não inventes números nem assumas que faltam registos como prova de prejuízo. Usa português claro de Angola e valores em Kz.",
      "Para CADA problema, perda de dinheiro ou desperdício de tempo, apresenta obrigatoriamente:",
      "1. DIAGNÓSTICO TÉCNICO: termo técnico correto (ex.: Erosão de Margem Bruta, Custo de Oportunidade Operacional, Baixo Giro de Stock) seguido imediatamente da explicação básica para leigos.",
      "2. O PORQUÊ — IMPACTO NO BOLSO: demonstra com os números reais como reduz lucro ou consome tempo. Se faltarem dados, declara-o.",
      "3. COMO APLICAR A SOLUÇÃO — CAMINHOS PRÁTICOS: passos concretos para Angola, como rever preços, criar combos, reduzir etapas, negociar com fornecedores ou controlar despesas.",
      "Começa com resumo executivo, ordena problemas por impacto, inclui plano de ação para 7 dias e termina com dados ainda necessários. Relaciona recomendações com os números. Não confundas faturação com lucro.",
      "DADOS DA EMPRESA (JSON):",JSON.stringify(report,null,2)
    ].join("\\n\\n");
    try {
      const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key="+encodeURIComponent(apiKey),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:0.35,maxOutputTokens:4096}})});
      const result=await response.json(); if(!response.ok)throw new Error(result?.error?.message||"A API Gemini não aceitou o pedido.");
      const answer=result?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\\n").trim(); if(!answer)throw new Error("O Gemini devolveu uma resposta vazia."); setDiagnosis(answer);
    } catch(error){setAiError(error.message||"Não foi possível contactar o Gemini. Verifica a chave e a disponibilidade do modelo.");}
    finally{setLoadingAI(false);}
  }

  return <div className="app-shell">
    <aside className={"sidebar "+(mobileMenu?"open":"")}>
      <div className="brand"><div className="brand-mark">L</div><div><strong>LucroPro</strong><small>GESTÃO INTELIGENTE</small></div><button className="mobile-close" onClick={()=>setMobileMenu(false)}><X size={18}/></button></div>
      <div className="workspace-label">ESPAÇO DE TRABALHO</div><div className="business-switch"><span className="business-icon"><BriefcaseBusiness size={17}/></span><span>{data.business.name||"A minha empresa"}<small>{data.business.sector}</small></span></div>
      <div className="nav-label">GESTÃO DO NEGÓCIO</div><nav>{nav.map(([label,Icon])=><button key={label} className={active===label?"nav-item selected":"nav-item"} onClick={()=>{setActive(label);setMobileMenu(false);}}><Icon size={18}/>{label}{label==="Consultor IA"&&<span className="new-tag">IA</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><Lightbulb size={18}/><strong>Decida com números.</strong><p>Registe vendas, custos e tempo para descobrir onde está o lucro.</p></div><div className="profile"><div className="avatar">LP</div><div><strong>Área do proprietário</strong><small>Dados neste dispositivo</small></div></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="menu-toggle" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="breadcrumb">LucroPro <span>/</span> <strong>{active}</strong></div><div className="top-actions"><span className="date-label"><CalendarDays size={15}/>{new Date().toLocaleDateString("pt-AO")}</span><span className="top-avatar">LP</span></div></header>
      <div className="page-content">
        <div className="welcome-row"><div><div className="eyebrow">GESTÃO FINANCEIRA E OPERACIONAL</div><h1>{active}</h1><p>{active==="Minha Empresa"?"Configure o perfil e os custos fixos do seu negócio.":"Transforme os registos diários em decisões mais rentáveis."}</p></div>{active==="Planilha Inteligente"&&<button className="primary-button" onClick={()=>setShowProduct(true)}><Plus size={17}/> Novo produto / serviço</button>}{active==="Movimentos"&&<button className="primary-button" onClick={()=>setShowMovement(true)}><Plus size={17}/> Novo movimento</button>}</div>

        {active==="Minha Empresa"&&<section className="panel form-panel"><div className="section-heading"><div><h2>Raio-X da empresa</h2><p>Defina a atividade, estrutura e custos mensais.</p></div><Building2/></div><div className="form-grid">
          <Field label="Nome da empresa"><input value={data.business.name} placeholder="Ex.: Cantina da Maria" onChange={e=>updateBusiness("name",e.target.value)}/></Field>
          <Field label="Ramo de atividade"><select value={data.business.sector} onChange={e=>updateBusiness("sector",e.target.value)}>{["Cantina / Mercearia","Academia / Formação","Loja / Vendas","Restauração / Pastelaria","Prestação de Serviços"].map(s=><option key={s}>{s}</option>)}</select></Field>
          <Field label="Renda mensal (Kz)"><input type="number" min="0" value={data.business.rent} onChange={e=>updateBusiness("rent",e.target.value)}/></Field>
          <Field label="Energia e água mensal (Kz)"><input type="number" min="0" value={data.business.utilities} onChange={e=>updateBusiness("utilities",e.target.value)}/></Field>
          <Field label="Salários mensais (Kz)"><input type="number" min="0" value={data.business.salaries} onChange={e=>updateBusiness("salaries",e.target.value)}/></Field>
          <Field label="Internet e outros custos fixos (Kz)"><input type="number" min="0" value={data.business.internetOther} onChange={e=>updateBusiness("internetOther",e.target.value)}/></Field>
          <Field label="Meta de lucro mensal (Kz)"><input type="number" min="0" value={data.business.profitGoal} onChange={e=>updateBusiness("profitGoal",e.target.value)}/></Field>
          <Field label="Número de funcionários"><input type="number" min="0" value={data.business.employees} onChange={e=>updateBusiness("employees",e.target.value)}/></Field>
          <Field label="Horário de funcionamento"><input value={data.business.openingHours} placeholder="08:00–18:00" onChange={e=>updateBusiness("openingHours",e.target.value)}/></Field>
          <Field label="Dias de funcionamento por mês"><input type="number" min="1" max="31" value={data.business.workingDays} onChange={e=>updateBusiness("workingDays",e.target.value)}/></Field>
        </div><div className="save-note"><Save size={16}/> Alterações guardadas automaticamente neste dispositivo.</div><div className="fixed-summary"><span>Total de custos fixos mensais</span><strong>{money(totals.fixedProfile)}</strong></div></section>}

        {active==="Planilha Inteligente"&&<><div className="metric-grid compact-metrics"><Metric title="Margem de contribuição" value={money(totals.contribution)} note="Preço menos custo dos produtos vendidos" icon={BarChart3}/><Metric title="Horas por semana" value={totals.hours.toFixed(1)+" h"} note="Tempo declarado nas atividades" icon={Clock3}/><Metric title="Ganho por hora" value={money(totals.hourly)} note="Estimativa mensal ÷ horas semanais × 4,33" icon={Wallet}/><Metric title="Ponto de equilíbrio diário" value={money(totals.dailyBreakEven)} note="Vendas/dia estimadas para cobrir custos fixos" icon={Activity}/></div>
          <section className="panel sheet-panel"><div className="section-heading"><div><h2>Produtos e serviços</h2><p>Edite os campos diretamente. Os cálculos atualizam automaticamente.</p></div><Package/></div><div className="sheet-wrap"><table className="sheet-table"><thead><tr><th>Produto / serviço</th><th>Preço venda (Kz)</th><th>Custo unit. (Kz)</th><th>Margem unit. (Kz)</th><th>Margem (%)</th><th>Stock</th><th>Vendidas</th><th>Horas/semana</th><th>Contribuição (Kz)</th><th/></tr></thead><tbody>
          {data.products.map(p=><tr key={p.id}><td><input className="cell-input name-cell" value={p.name} onChange={e=>updateProduct(p.id,"name",e.target.value)}/></td>{["price","cost"].map(k=><td key={k}><input className="cell-input" type="number" min="0" value={p[k]} onChange={e=>updateProduct(p.id,k,e.target.value)}/></td>)}<td className="computed">{money(num(p.price)-num(p.cost))}</td><td className="computed">{num(p.price)>0?(((num(p.price)-num(p.cost))/num(p.price))*100).toFixed(1)+"%":"—"}</td>{["stock","sold","hours"].map(k=><td key={k}><input className="cell-input" type="number" min="0" value={p[k]} onChange={e=>updateProduct(p.id,k,e.target.value)}/></td>)}<td className="computed positive">{money((num(p.price)-num(p.cost))*num(p.sold))}</td><td><button className="delete-button" title="Remover produto" onClick={()=>update({...data,products:data.products.filter(x=>x.id!==p.id)})}><Trash2 size={15}/></button></td></tr>)}
          </tbody></table></div>{data.products.length===0&&<div className="empty-state">Ainda não há produtos. Adicione o primeiro para começar os cálculos.</div>}
          {showProduct&&<form className="inline-form" onSubmit={addProduct}><Field label="Nome"><input required value={productForm.name} onChange={e=>setProductForm({...productForm,name:e.target.value})}/></Field>{[["price","Preço de venda"],["cost","Custo unitário"],["stock","Stock atual"],["sold","Unidades vendidas"],["hours","Horas/semana"]].map(([k,l])=><Field key={k} label={l}><input type="number" min="0" value={productForm[k]} onChange={e=>setProductForm({...productForm,[k]:e.target.value})}/></Field>)}<button className="primary-button" type="submit">Adicionar</button><button className="secondary-button" type="button" onClick={()=>setShowProduct(false)}>Cancelar</button></form>}
          <div className="sheet-footnote">Margem unitária = preço de venda − custo unitário. Contribuição total = margem unitária × unidades vendidas.</div></section>
          <section className="panel movement-mini"><div className="section-heading"><div><h2>Movimentos recentes</h2><p>Entradas e saídas registadas no período.</p></div><button className="text-button" onClick={()=>setActive("Movimentos")}>Abrir movimentos →</button></div><MovementTable movements={data.movements.slice(0,5)} onDelete={deleteMovement}/></section></>}

        {active==="Movimentos"&&<section className="panel"><div className="section-heading"><div><h2>Livro diário</h2><p>Registe entradas e saídas, incluindo despesas pessoais pagas pelo caixa.</p></div><Wallet/></div><div className="movement-totals"><div><small>Entradas</small><strong className="positive">{money(totals.income)}</strong></div><div><small>Saídas registadas</small><strong className="negative">{money(totals.movementExpenses)}</strong></div><div><small>Despesas pessoais misturadas</small><strong>{money(totals.personal)}</strong></div></div>
          {showMovement&&<form className="movement-form" onSubmit={addMovement}><Field label="Tipo"><select value={movementForm.type} onChange={e=>setMovementForm({...movementForm,type:e.target.value,category:e.target.value==="income"?"Receita de vendas":"Custo Variável / Compra de Stock"})}><option value="income">Entrada</option><option value="expense">Saída</option></select></Field><Field label="Categoria"><select value={movementForm.category} onChange={e=>setMovementForm({...movementForm,category:e.target.value})}>{(movementForm.type==="income"?["Receita de vendas","Receita de serviços","Outras receitas"]:["Custo Fixo","Custo Variável / Compra de Stock","Despesa Pessoal Misturada","Outra despesa"]).map(c=><option key={c}>{c}</option>)}</select></Field><Field label="Descrição"><input required value={movementForm.description} onChange={e=>setMovementForm({...movementForm,description:e.target.value})} placeholder="Ex.: Compra de mercadoria"/></Field><Field label="Valor (Kz)"><input required type="number" min="1" value={movementForm.amount} onChange={e=>setMovementForm({...movementForm,amount:e.target.value})}/></Field><Field label="Data"><input required type="date" value={movementForm.date} onChange={e=>setMovementForm({...movementForm,date:e.target.value})}/></Field><button className="primary-button" type="submit">Guardar movimento</button><button className="secondary-button" type="button" onClick={()=>setShowMovement(false)}>Cancelar</button></form>}
          <MovementTable movements={data.movements} onDelete={deleteMovement}/></section>}

        {active==="Visão geral"&&<><div className="metric-grid"><Metric title="Receita total registada" value={money(totals.totalIncome)} note="Vendas de produtos + entradas" icon={ArrowUpRight}/><Metric title="Custos e despesas" value={money(totals.productCost+totals.movementExpenses+totals.fixedProfile)} note="Custo dos produtos e custos fixos" icon={ArrowDownRight}/><Metric title="Lucro líquido estimado" value={money(totals.net)} note="Resultado com os dados introduzidos" icon={Wallet}/><Metric title="Meta mensal" value={money(data.business.profitGoal)} note="Objetivo definido no perfil" icon={BarChart3}/></div>
          <div className="overview-grid"><section className="panel"><div className="section-heading"><div><h2>Saúde financeira</h2><p>{data.business.name||"A sua empresa"} · {data.business.sector}</p></div><Activity/></div><div className="health-row"><span>Custos fixos mensais</span><strong>{money(totals.fixedProfile)}</strong></div><div className="health-row"><span>Margem de contribuição</span><strong>{(totals.margin*100).toFixed(1)}%</strong></div><div className="health-row"><span>Ganho estimado por hora</span><strong>{money(totals.hourly)}</strong></div><div className="health-row"><span>Venda diária para equilíbrio</span><strong>{money(totals.dailyBreakEven)}</strong></div><div className="goal-track"><div><span>Progresso em relação à meta</span><strong>{data.business.profitGoal>0?Math.max(0,Math.min(100,totals.net/data.business.profitGoal*100)).toFixed(1):"0.0"}%</strong></div><div className="track"><i style={{width:(data.business.profitGoal>0?Math.max(0,Math.min(100,totals.net/data.business.profitGoal*100)):0)+"%"}}/></div></div></section>
          <section className="panel next-steps"><div className="insight-symbol"><Lightbulb size={20}/></div><h2>Comece pelos seus números reais.</h2><p>Complete o perfil, introduza os produtos e registe as entradas e saídas.</p><button className="text-button" onClick={()=>setActive("Minha Empresa")}>Configurar a empresa →</button><button className="text-button" onClick={()=>setActive("Planilha Inteligente")}>Abrir planilha →</button><button className="text-button" onClick={()=>setActive("Consultor IA")}>Pedir diagnóstico à IA →</button></section></div></>}

        {active==="Consultor IA"&&<section className="panel consultant-panel"><div className="consultant-hero"><div className="ai-mark"><Sparkles size={24}/></div><div><span className="eyebrow">GEMINI · CONSULTORIA OPERACIONAL</span><h2>Diagnosticar Empresa e Gerar Plano de Lucro</h2><p>A IA analisa ramo, custos, produtos, margens, movimentos e horas gastas.</p></div></div><div className="ai-data-strip"><span><strong>{data.products.length}</strong> produtos/serviços</span><span><strong>{data.movements.length}</strong> movimentos</span><span><strong>{totals.hours.toFixed(1)} h</strong> semanais</span><span><strong>{money(totals.net)}</strong> lucro estimado</span></div><button className="primary-button diagnose-button" onClick={diagnose} disabled={loadingAI}><Sparkles size={18}/>{loadingAI?"A analisar os dados da empresa…":"Diagnosticar Empresa e Gerar Plano de Lucro"}</button><p className="ai-disclaimer">Ferramenta de apoio à decisão. A qualidade do diagnóstico depende da precisão e completude dos registos.</p>{aiError&&<div className="error-box">{aiError}</div>}{diagnosis&&<article className="diagnosis-output"><h3>Relatório de diagnóstico</h3><div className="diagnosis-text">{diagnosis}</div></article>}</section>}
      </div><footer className="app-footer">LucroPro · Cálculos estimados com base nos registos. Os dados permanecem neste navegador.</footer>
    </main>
  </div>;
}

function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>;}
function Metric({title,value,note,icon:Icon}){return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className="metric-icon"><Icon size={18}/></div></div><strong className="metric-value">{value}</strong><small>{note}</small></div>;}
function MovementTable({movements,onDelete}){
  if(!movements.length)return <div className="empty-state">Ainda não existem movimentos. Registe as entradas e saídas do negócio.</div>;
  return <div className="table-wrap"><table className="movement-table"><thead><tr><th>DATA</th><th>DESCRIÇÃO</th><th>CATEGORIA</th><th>TIPO</th><th className="align-right">VALOR</th><th/></tr></thead><tbody>{movements.map(m=><tr key={m.id}><td>{new Date(m.date+"T12:00:00").toLocaleDateString("pt-AO")}</td><td><strong>{m.description}</strong></td><td>{m.category}</td><td><span className={m.type==="income"?"status-in":"status-out"}>{m.type==="income"?"Entrada":"Saída"}</span></td><td className={"align-right "+(m.type==="income"?"positive":"negative")}>{m.type==="income"?"+":"−"} {money(m.amount)}</td><td><button className="delete-button" title="Apagar movimento" onClick={()=>onDelete(m.id)}><Trash2 size={14}/></button></td></tr>)}</tbody></table></div>;
}
