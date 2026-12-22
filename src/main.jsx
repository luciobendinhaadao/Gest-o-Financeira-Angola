import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

class AppErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  componentDidCatch(error,info){console.error("LucroPro render error:",error,info);}
  render(){
    if(this.state.error)return <main className="error-screen"><div className="error-card"><h1>Não foi possível abrir a aplicação</h1><p>O LucroPro encontrou um erro ao carregar esta página. Os seus registos guardados não foram apagados.</p><details><summary>Detalhes técnicos</summary><pre>{String(this.state.error?.message||this.state.error)}</pre></details><button onClick={()=>window.location.reload()}>Tentar novamente</button></div></main>;
    return this.props.children;
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>
);
