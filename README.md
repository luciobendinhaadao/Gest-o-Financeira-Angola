# LucroPro

**O caderno de contas do empresário angolano, com um consultor lá dentro.**

Aplicação mobile-first em português de Angola, com valores em Kz e cinco áreas:

- **Hoje:** vendas, lucro estimado, perdas, progresso da meta e registo rápido (Vendi, Gastei, Perdi).
- **Caixa:** planilha editável por produto, serviço ou operação, com custos, stock, vendas e perdas.
- **Plano:** descrição livre do negócio, investimento, caixa, stock, metas, prazo e nível indicativo de maturidade.
- **Consultor:** memorando de diagnóstico e acções práticas, através de Supabase Edge Function autenticada.
- **Academia:** oito pilares de gestão e biblioteca de conteúdos introdutórios.

## Arquitectura

- React + Vite, publicado no GitHub Pages.
- Supabase Auth para contas de utilizador.
- Supabase Postgres com Row Level Security para dados separados por utilizador.
- Tabela `user_workspace` para sincronizar o espaço de trabalho da conta.
- Cache local para continuidade offline; os dados locais são separados por utilizador.
- Edge Function `lucropro-consultor` para chamar o Gemini no servidor, sem colocar a chave no bundle público.
- Limite de 8 análises por utilizador em cada janela de 24 horas.
- PWA com manifesto, ícone e service worker.

## Configuração do Consultor IA

A função já está publicada no projecto Supabase `lmxlxqcmgszyzqjgpyyf`. Para activar as análises, definir os seguintes secrets no Supabase Dashboard, em **Edge Functions → Secrets**:

- `GEMINI_API_KEY`: chave privada da Google AI.
- `GEMINI_MODEL`: nome do modelo disponível na conta Google; valor recomendado inicial: `gemini-3.5-flash-lite`.

Nunca colocar a chave Gemini em variáveis `VITE_*`, no GitHub Pages, nem em ficheiros públicos. A função utiliza a sessão autenticada do utilizador e mantém `verify_jwt=true`.

## Dados, cálculos e limites actuais

A planilha calcula o resultado simplificado como vendas menos custos e perdas. Não é lucro contabilístico completo: impostos, despesas operacionais, depreciação, dívidas e outros encargos só entram quando forem registados de forma própria. Não misture períodos nem duplique custos. O nível de maturidade actual é indicativo, não uma auditoria.

A cache offline permite continuar a consultar e registar dados no dispositivo. A sincronização com Supabase exige ligação à internet. A resolução de conflitos e a sincronização entre dispositivos devem ser validadas em utilização real antes de disponibilizar a aplicação comercialmente.

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

## Publicação

O workflow `.github/workflows/deploy.yml` compila e publica em GitHub Pages. O projecto utiliza o caminho base `/Gest-o-Financeira-Angola/`.

## Segurança e privacidade

Os dados de gestão são guardados na conta autenticada. O Consultor envia a descrição e os indicadores do negócio ao fornecedor de IA quando o utilizador solicita uma análise. Não introduza palavras-passe ou dados pessoais desnecessários de clientes. O utilizador deve poder sair da conta e solicitar a eliminação dos seus dados.
