import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// Diagnóstico global: evita que erros antes do React deixem apenas o ecrã de abertura.
function showBootError(message) {
  const root = document.getElementById("root");
  if (!root) return;
  root.innerHTML = "";
  const screen = document.createElement("main");
  screen.className = "error-screen";
  const card = document.createElement("section");
  card.className = "error-card";
  const title = document.createElement("h1");
  title.textContent = "A Academia de Xadrez LBA encontrou um erro";
  const detail = document.createElement("p");
  detail.textContent = message || "O navegador não conseguiu iniciar a aplicação.";
  const note = document.createElement("p");
  note.textContent = "Os registos guardados neste dispositivo não foram apagados.";
  const retry = document.createElement("button");
  retry.textContent = "Tentar novamente";
  retry.onclick = () => window.location.reload();
  card.append(title, detail, note, retry);
  screen.append(card);
  root.append(screen);
}
window.addEventListener("error", event => {
  if (!document.getElementById("root")?.hasChildNodes()) {
    showBootError(event.message || "Falha ao carregar um ficheiro da aplicação.");
  }
});
window.addEventListener("unhandledrejection", event => {
  console.error("LBA unhandled rejection:", event.reason);
});

class AppErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  componentDidCatch(error,info){console.error("Academia de Xadrez LBA render error:",error,info);}
  render(){
    if(this.state.error)return <main className="error-screen"><div className="error-card"><h1>Não foi possível abrir a aplicação</h1><p>A Academia de Xadrez LBA encontrou um erro ao carregar esta página. Os seus registos guardados não foram apagados.</p><details><summary>Detalhes técnicos</summary><pre>{String(this.state.error?.message||this.state.error)}</pre></details><button onClick={()=>window.location.reload()}>Tentar novamente</button></div></main>;
    return this.props.children;
  }
}

try {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<AppErrorBoundary><App /></AppErrorBoundary>);
} catch (error) {
  console.error("LBA bootstrap error:", error);
  showBootError(error?.message || String(error));
}
