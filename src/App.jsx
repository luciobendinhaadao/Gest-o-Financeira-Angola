import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness,
  ChartNoAxesCombined, ChevronDown, CircleHelp, LayoutDashboard,
  Lightbulb, Menu, Plus, Search, Settings, ShoppingBag, Wallet,
  X, TrendingUp, Package, CalendarDays, Sparkles
} from "lucide-react";

const initialEntries = [
  { id: 1, type: "income", title: "Vendas do dia", category: "Vendas", amount: 85000, date: "2026-12-20" },
  { id: 2, type: "expense", title: "Reposição de mercadoria", category: "Stock", amount: 32000, date: "2026-12-20" },
  { id: 3, type: "expense", title: "Transporte", category: "Operacional", amount: 6500, date: "2026-12-19" },
  { id: 4, type: "income", title: "Serviços", category: "Serviços", amount: 25000, date: "2026-12-19" }
];
const money = value => new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(value) + " Kz";

export default function App() {
  const [entries, setEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lucropro_entries")) || initialEntries; }
    catch { return initialEntries; }
  });
  const [active, setActive] = useState("Visão geral");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "income", title: "", category: "Vendas", amount: "", date: new Date().toISOString().slice(0, 10) });
  const [business, setBusiness] = useState("O meu negócio");
  const [mobileMenu, setMobileMenu] = useState(false);

  const totals = useMemo(() => {
    const income = entries.filter(e => e.type === "income").reduce((s, e) => s + Number(e.amount), 0);
    const expenses = entries.filter(e => e.type === "expense").reduce((s, e) => s + Number(e.amount), 0);
    return { income, expenses, profit: income - expenses };
  }, [entries]);

  function saveEntry(event) {
    event.preventDefault();
    if (!form.title.trim() || !Number(form.amount) || Number(form.amount) <= 0) return;
    const next = [{ ...form, id: Date.now(), amount: Number(form.amount) }, ...entries];
    setEntries(next);
    localStorage.setItem("lucropro_entries", JSON.stringify(next));
    setForm({ type: "income", title: "", category: "Vendas", amount: "", date: new Date().toISOString().slice(0, 10) });
    setShowForm(false);
  }

  const nav = [
    { label: "Visão geral", icon: LayoutDashboard },
    { label: "Movimentos", icon: Activity },
    { label: "Análise de lucro", icon: ChartNoAxesCombined },
    { label: "Stock", icon: Package },
    { label: "Consultor IA", icon: Sparkles }
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark">L</div><div><strong>LucroPro</strong><small>GESTÃO INTELIGENTE</small></div><button className="mobile-close" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
        <div className="workspace-label">ESPAÇO DE TRABALHO</div>
        <button className="business-switch"><span className="business-icon"><BriefcaseBusiness size={17}/></span><span>{business}<small>Plano de demonstração</small></span><ChevronDown size={15}/></button>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={active === label ? "nav-item selected" : "nav-item"} onClick={() => { setActive(label); setMobileMenu(false); }}><Icon size={18}/>{label}{label === "Consultor IA" && <span className="new-tag">IA</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><strong>Precisa de ajuda?</strong><p>Aprenda a tirar melhor proveito do LucroPro.</p><button onClick={() => setActive("Ajuda")}>Centro de ajuda <ArrowUpRight size={14}/></button></div><button className="nav-item"><Settings size={18}/> Definições</button><div className="profile"><div className="avatar">LA</div><div><strong>Administrador</strong><small>Conta de demonstração</small></div><ChevronDown size={15}/></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><button className="menu-toggle" onClick={() => setMobileMenu(true)}><Menu/></button><div className="breadcrumb">Negócio <span>/</span> <strong>{active}</strong></div><div className="top-actions"><span className="date-label"><CalendarDays size={15}/> 20 Dez, 2026</span><button className="icon-button" aria-label="Notificações"><Bell size={18}/><i/></button><div className="top-avatar">LA</div></div></header>
        <div className="page-content">
          <div className="welcome-row"><div><div className="eyebrow">DOMINGO, 20 DE DEZEMBRO</div><h1>{active === "Visão geral" ? "Visão geral do negócio" : active}</h1><p>Acompanhe o dinheiro que entra, sai e fica no seu negócio.</p></div><button className="primary-button" onClick={() => setShowForm(true)}><Plus size={18}/> Novo movimento</button></div>

          {active === "Visão geral" || active === "Movimentos" ? <>
            <section className="metric-grid">
              <Metric title="Receitas registadas" value={money(totals.income)} icon={ArrowUpRight} tone="green" note="Total dos registos de demonstração"/>
              <Metric title="Despesas registadas" value={money(totals.expenses)} icon={ArrowDownRight} tone="orange" note="Custos e despesas inseridos"/>
              <Metric title="Resultado operacional" value={money(totals.profit)} icon={Wallet} tone="blue" note="Receitas menos despesas"/>
              <Metric title="Margem sobre receitas" value={totals.income ? (totals.profit / totals.income * 100).toFixed(1) + "%" : "0%"} icon={TrendingUp} tone="purple" note="Resultado ÷ receitas"/>
            </section>
            <section className="content-grid">
              <div className="panel movements-panel"><div className="panel-heading"><div><h2>Movimentos recentes</h2><p>Últimos registos financeiros</p></div><button className="text-button" onClick={() => setActive("Movimentos")}>Ver todos <ArrowUpRight size={14}/></button></div>
                <div className="table-wrap"><table><thead><tr><th>DESCRIÇÃO</th><th>CATEGORIA</th><th>DATA</th><th className="align-right">VALOR</th></tr></thead><tbody>{entries.slice(0, 6).map(item => <tr key={item.id}><td><div className="entry-title"><span className={item.type === "income" ? "entry-icon income" : "entry-icon expense"}>{item.type === "income" ? <ArrowDownRight size={15}/> : <ArrowUpRight size={15}/>}</span><strong>{item.title}</strong></div></td><td><span className="category-pill">{item.category}</span></td><td className="muted">{new Date(item.date + "T12:00:00").toLocaleDateString("pt-AO")}</td><td className={item.type === "income" ? "amount income-text align-right" : "amount expense-text align-right"}>{item.type === "income" ? "+" : "−"} {money(item.amount)}</td></tr>)}</tbody></table></div>
                {entries.length === 0 && <div className="empty-state">Ainda não existem movimentos. Registe a primeira entrada ou despesa.</div>}
              </div>
              <div className="panel insight-panel"><div className="insight-top"><div className="insight-symbol"><Lightbulb size={19}/></div><span className="insight-label">PONTO DE ATENÇÃO</span></div><h2>Comece pelos números reais.</h2><p>O LucroPro precisa dos seus registos para identificar desperdícios, calcular margens e encontrar oportunidades de melhoria.</p><div className="insight-check"><span>01</span> Registe todas as vendas</div><div className="insight-check"><span>02</span> Registe compras e despesas</div><div className="insight-check"><span>03</span> Analise o resultado do período</div><button className="insight-button" onClick={() => setShowForm(true)}>Adicionar movimento <ArrowUpRight size={15}/></button></div>
            </section>
            <div className="disclaimer"><Sparkles size={15}/> <span><strong>Dados de demonstração:</strong> estes valores são exemplos iniciais. Substitua-os pelos dados reais do seu negócio. O resultado apresentado não é ainda uma demonstração contabilística completa.</span></div>
          </> : <section className="panel coming-panel"><div className="coming-icon">{active === "Consultor IA" ? <Sparkles/> : active === "Stock" ? <ShoppingBag/> : <ChartNoAxesCombined/>}</div><h2>{active === "Consultor IA" ? "O seu consultor de lucro está a ser preparado" : "Estamos a preparar esta área"}</h2><p>{active === "Consultor IA" ? "Em breve poderá fazer perguntas sobre preços, margens, despesas e oportunidades de crescimento com base nos dados do seu negócio." : "Esta funcionalidade fará parte das próximas etapas do LucroPro."}</p><span className="coming-tag">EM DESENVOLVIMENTO</span></section>}
        </div>
      </main>

      {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-heading"><div><span className="eyebrow">REGISTO FINANCEIRO</span><h2>Novo movimento</h2></div><button className="icon-button" onClick={() => setShowForm(false)}><X size={19}/></button></div><form onSubmit={saveEntry}><label>Tipo de movimento</label><div className="type-switch"><button type="button" className={form.type === "income" ? "type-option active-income" : "type-option"} onClick={() => setForm({ ...form, type: "income", category: "Vendas" })}><ArrowDownRight size={16}/> Receita</button><button type="button" className={form.type === "expense" ? "type-option active-expense" : "type-option"} onClick={() => setForm({ ...form, type: "expense", category: "Operacional" })}><ArrowUpRight size={16}/> Despesa</button></div><label htmlFor="title">Descrição</label><input id="title" required placeholder="Ex.: Venda de produtos" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}/><label htmlFor="category">Categoria</label><select id="category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{(form.type === "income" ? ["Vendas", "Serviços", "Outras receitas"] : ["Stock", "Salários", "Renda", "Transporte", "Operacional", "Outras despesas"]).map(c => <option key={c}>{c}</option>)}</select><label htmlFor="amount">Valor (Kz)</label><input id="amount" required type="number" min="1" placeholder="Ex.: 25000" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}/><label htmlFor="date">Data</label><input id="date" required type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}/><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancelar</button><button type="submit" className="primary-button">Guardar movimento</button></div></form></div></div>}
    </div>
  );
}

function Metric({ title, value, icon: Icon, tone, note }) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}><Icon size={18}/></div></div><strong className="metric-value">{value}</strong><small>{note}</small></div>;
}