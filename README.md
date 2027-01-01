<a href="https://wanderson-blima.github.io/pod-academy-credit-risk/"><img src="docs/cartao.jpg" alt="Quem vai pagar a primeira fatura? Modelo de risco de crédito para telecom, 3º lugar no Super Hackathon da PoD Academy."></a>

# Score de crédito para telecom

**[Abrir a página](https://wanderson-blima.github.io/pod-academy-credit-risk/)** para escolher a nota mínima, ver quem é aprovado e quanto isso rende, e acompanhar o caminho do dado bruto até a nota.

Quando um cliente sai do pré-pago para um plano com fatura, a operadora passa a correr o risco de não receber. Este projeto calcula, antes da aprovação, a chance de a pessoa não pagar a primeira fatura.

Feito pela **Squad 02** no Super Hackathon Full Stack Dados & Analytics da PoD Academy, em parceria com uma empresa de telecomunicações e a Oracle. Ficamos em **3º lugar**. Assumi a liderança da squad no meio do desafio.

## Resultado

| Medida, em meses que o modelo não viu | Valor |
|---|---|
| KS | 0,350 |
| AUC | 0,737 |
| Gini | 47,4% |
| Estabilidade (PSI) | 0,0008 |

O modelo final é a média de três: LightGBM, XGBoost e CatBoost. A comparação com os outros está na [curva ROC](oci-oracle-cloud/artifacts/plots/roc_overlay_oot_20260311_015100.png).

## O que isso muda no negócio

Recusar mais gente derruba a inadimplência, mas também manda embora bons clientes. Na nossa simulação, só o corte mais leve deu ganho:

<p><picture>
  <source media="(max-width: 700px)" srcset="imagens/cortes-celular.png">
  <img src="imagens/cortes.png" alt="Resultado de cada corte do score, em milhões de reais. Corte 300: aprova 93%, 18,4% deles não pagam e ganha 1,7. Corte 400: aprova 83%, 15,6% não pagam e empata. Corte 500: aprova 70%, 12,5% não pagam e perde 6,3. Corte 600: aprova 54%, 9,7% não pagam e perde 17,1. Corte 700: aprova 36%, 7,2% não pagam e perde 32. Sem modelo, 21,3% não pagam.">
</picture></p>

É uma estimativa: usa a mediana da fatura em aberto como valor da perda. A conta completa está na [análise de valor](oci-oracle-cloud/docs/model/business-value-analysis.md).

## Como foi feito

<p><picture>
  <source media="(max-width: 700px)" srcset="imagens/caminho-celular.png">
  <img src="imagens/caminho.png" alt="Caminho do dado em quatro etapas. Dados: 163 milhões de registros em 19 tabelas. Preparo: bronze, prata e ouro. Modelo: 110 de 357 variáveis e cinco modelos comparados. Score: nota de 0 a 1000, em que 60,6% da faixa mais baixa e 7,2% da mais alta não pagaram a primeira fatura.">
</picture></p>

1. **Dados:** mais de 160 milhões de registros em 19 tabelas, entre recargas, pagamentos, faturas e cadastro. A base é anonimizada e não acompanha o código.
2. **Preparação:** camadas bronze, prata e ouro. No fim, 3,9 milhões de linhas, uma por cliente em cada um dos 6 meses, com 402 colunas.
3. **Seleção:** de 357 variáveis candidatas para 110.
4. **Modelos:** cinco algoritmos ajustados e comparados em meses fora do treino.
5. **Operação:** score em lote, monitoramento de mudança nos dados e orquestração com Airflow.

O trabalho começou no Microsoft Fabric e depois foi levado para a Oracle Cloud, com infraestrutura em Terraform. Usamos agentes de IA no desenvolvimento.

## Prêmio

<img src="docs/fotos/certificado.jpg" width="560" alt="Certificado de 3º lugar no Super Hackathon Full Stack Dados &amp; Analytics da PoD Academy, da squad 2">

## Onde está cada coisa

| Pasta | Conteúdo |
|---|---|
| [`fabric/`](fabric/README.md) | primeira versão, em PySpark e Delta Lake |
| [`oci-oracle-cloud/`](oci-oracle-cloud/README.md) | versão final: scripts, infraestrutura, pesquisa e documentação |
| [`oci-oracle-cloud/docs/model/`](oci-oracle-cloud/docs/model/) | escolha do modelo, cortes, valor e monitoramento |

O ambiente do hackathon foi desligado, então o código serve para leitura e reaproveitamento, não para rodar direto.
