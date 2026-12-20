# LucroPro

**Gestão financeira e operacional para micro e pequenas empresas em Angola.**

## Áreas implementadas
- **Minha Empresa:** ramo de atividade, estrutura, horário, meta de lucro e custos fixos mensais.
- **Planilha Inteligente:** produtos/serviços editáveis, preço, custo unitário, stock, unidades vendidas, horas semanais e margem de contribuição.
- **Movimentos:** registo diário de entradas e saídas, incluindo custos fixos, compras de stock e despesas pessoais misturadas.
- **Consultor IA:** diagnóstico com Gemini, incluindo diagnóstico técnico explicado, impacto financeiro e plano de ação prático.

## Cálculos
- Margem de contribuição unitária e total.
- Lucro líquido estimado a partir dos produtos vendidos, entradas, custos fixos e despesas.
- Ganho estimado por hora (lucro mensal estimado dividido pelas horas semanais × 4,33).
- Ponto de equilíbrio diário estimado com base na margem registada e custos fixos.

**Nota contabilística:** compras de stock são tratadas como saídas de caixa, não como custo integral do período; o custo dos produtos vendidos é calculado pelo custo unitário × unidades vendidas. Assim evita-se contar a mesma mercadoria duas vezes no cálculo do lucro. Se existir pelo menos um custo fixo no perfil, o total do perfil é usado no lucro; caso contrário, o sistema usa os movimentos classificados como custo fixo. Não duplique custos fixos entre as duas áreas. Não registe as mesmas vendas simultaneamente na coluna de unidades vendidas e como entradas de movimentos.

## Executar localmente
```bash
npm install
cp .env.example .env
# Preencha VITE_GEMINI_API_KEY no .env
npm run dev
```

## Publicar no GitHub Pages
O workflow `.github/workflows/deploy.yml` compila e publica a aplicação na branch `main`.

1. Em **Settings → Secrets and variables → Actions**, crie o secret `VITE_GEMINI_API_KEY`.
2. Coloque o valor da chave Google AI Studio nesse secret.
3. O próximo push à branch `main` executa o build e a publicação.

O ficheiro `.env` não deve ser enviado ao GitHub. Use apenas o secret do Actions para o build publicado.

## Segurança importante da integração Gemini
O prefixo `VITE_` faz com que a variável seja incluída no JavaScript enviado ao navegador. Portanto, uma chave inserida no build do GitHub Pages **não permanece secreta**: visitantes podem extraí-la e consumir a quota da API. Restringir a chave por API e quotas ajuda, mas não a torna secreta. Para uso comercial, migre o pedido Gemini para uma função backend (por exemplo, Supabase Edge Function) e mantenha a chave apenas no servidor.

## Persistência
Nesta versão, os dados da empresa são guardados no armazenamento local do navegador. Não há ainda sincronização entre dispositivos, autenticação nem base de dados partilhada. Faça cópias dos dados antes de limpar os dados do navegador.

## Limitações dos indicadores
Os resultados são estimativas e dependem da qualidade dos dados introduzidos. O ganho por hora usa uma estimativa de 4,33 semanas por mês. O ponto de equilíbrio diário é aproximado e usa a margem de contribuição registada nos produtos.
