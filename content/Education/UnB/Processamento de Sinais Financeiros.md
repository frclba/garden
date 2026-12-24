---
tags:
  - area/wealth
  - context/markets
---
[[UnB]] | [[algo trade]]

**Preço é sinal enterrado em ruído. O trabalho é modelar o ruído, extrair o pouco que sobra e apostar pequeno até o mercado real confirmar.**

## Objetivos

1. **Modelagem estocástica do preço.** Tratar o preço como processo aleatório com deriva e volatilidade.
2. **Portfólios otimizados.** Conceber a combinação de ativos com o melhor retorno por unidade de risco.
3. **Algoritmos e robôs.** Chegar até a codificação de sistemas de [[algo trade]].

No caminho: reconhecimento de padrões, fundamentos, técnicas e métodos para modelar o mercado.

## O sinal em quatro fórmulas

**Retorno logarítmico.** Preço não é estacionário, retorno quase é. Sempre modele o retorno.

$$r_t = \ln\frac{P_t}{P_{t-1}}$$

**Movimento browniano geométrico.** A deriva empurra, a volatilidade sacode.

$$dS = \mu S\,dt + \sigma S\,dW$$

**Volatilidade cresce com a raiz do tempo.** Um ativo que oscila 1% ao dia oscila $1\% \times \sqrt{252} \approx 15{,}9\%$ ao ano.

**Índice de Sharpe.** Retorno acima da taxa livre de risco, dividido pela volatilidade. Fundo que rende 18% com juro de 12% e volatilidade de 15% tem Sharpe 0,4. No Brasil a Selic é o adversário a bater.

## Caixa de ferramentas

* **Média móvel:** um filtro passa-baixa. Tira ruído e cobra atraso.
* **Filtro de Kalman:** estima um valor escondido que muda no tempo, como o beta entre dois ativos.
* **GARCH:** dias agitados vêm em bando. O modelo prevê o tamanho do movimento, nunca a direção.
* **PCA:** separa o que move todos os ativos do que move um só.
* **Markowitz (1952):** o risco da carteira depende da correlação, muito mais do que do risco de cada ativo.

## Backtesting: a escada

1. **Teste com dados simulados.** Gere ruído puro. Se o robô lucra em ruído, o erro está no código.
2. **Teste com dados reais.** Treine em um período, valide no seguinte, avance a janela. Desconte corretagem, spread e escorregamento.
3. **Valide com valores pequenos.** Dinheiro real revela a execução que o papel escondia.
4. **Escale.** Dobre só enquanto o resultado ao vivo ficar perto do teste.

Pule um degrau e o mercado cobra a aula.

## Como o backtest mente

* **Vazamento do futuro.** Normalizar janeiro com a média do ano inteiro é usar informação que ninguém tinha em janeiro.
* **Sobrevivência.** Testar só com empresas que ainda existem apaga as que quebraram.
* **Garimpo.** David Leinweber juntou produção de manteiga em Bangladesh, queijo americano e população de ovelhas e "explicou" 99% do S&P 500 entre 1981 e 1993. Depois disso, a fórmula não serviu para nada, como ele queria provar.
* **Tentativas demais.** Bailey e López de Prado calcularam o limite: com cinco anos de dados, depois de umas 45 variações testadas, um Sharpe de 1 aparece por pura sorte. Anote cada tentativa.

## O placar brasileiro

Chague, De-Losso e Giovannetti seguiram quem começou a fazer day trade no mercado futuro brasileiro entre 2013 e 2015. Entre os que insistiram por mais de 300 pregões, **97% perderam dinheiro**. Cerca de 1% ganhou mais que um salário mínimo.

Quem opera no olho contra máquinas vira o sinal que elas colhem. Construa a máquina ou compre o índice.

---
Relacionadas: [[Investing]], [[Quant]], [[Data crunching]], [[Machine Learning]], [[Actuarial Science & Quantitative Analysis]], [[Linear Algebra]]
