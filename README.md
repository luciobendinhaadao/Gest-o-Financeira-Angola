# LucroPro

**Sistema universal de gestão, planilha viva e academia de gestão para micro e pequenas empresas em Angola.**

## Experiência actual — quatro módulos
- **Diagnóstico & Metas:** descrição livre do negócio, investimento, caixa, stock, meta e prazo; progresso, necessidade diária e nível de maturidade indicativo.
- **Planilha Excel:** linhas editáveis para qualquer produto, serviço ou operação; custos, stock, vendas, perdas, lucro simplificado e comparação visual.
- **Consultor IA:** análise da descrição e dos registos com Google Gemini, organizada em raio-X, diagnóstico técnico explicado e plano prático de sete dias.
- **Academia:** conteúdos introdutórios sobre os oito pilares da gestão e biblioteca de leitura prática.

## Indicadores e limites
A planilha calcula, por linha, vendas menos custos e perdas. O resultado é **simplificado**, não um lucro contabilístico completo: despesas operacionais, impostos, dívidas, depreciação e outros encargos só são considerados quando forem registados e suportados por funcionalidades próprias. Não misture valores de períodos diferentes nem duplique custos.

O nível de maturidade é uma indicação preliminar baseada nos dados preenchidos, não uma auditoria nem uma avaliação completa dos oito pilares. As previsões só são fiáveis quando os registos representam um período conhecido e consistente.

## Dados e privacidade
Os dados são guardados em `localStorage` no navegador e dispositivo actuais. Ainda não há autenticação, base de dados central, cópia de segurança nem sincronização entre dispositivos. Limpar os dados do navegador pode apagar os registos.

## Inteligência Artificial
O projecto usa Google Gemini através de `VITE_GEMINI_API_KEY`. A chave incorporada numa aplicação Vite no browser fica acessível no bundle público; o GitHub Secret protege o processo de build, mas **não transforma a chave num segredo no cliente**. Para utilização comercial, migrar o pedido para um backend ou Supabase Edge Function com controlo de acesso e limites de utilização.

## Desenvolvimento
```bash
npm install
cp .env.example .env
# Preencha VITE_GEMINI_API_KEY no .env
npm run dev
npm run build
```

## Publicação
O workflow `.github/workflows/deploy.yml` compila e publica no GitHub Pages. Configure o secret `VITE_GEMINI_API_KEY` em **Settings → Secrets and variables → Actions**.
