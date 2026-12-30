# Score de crédito para telecom

Quando um cliente sai do pré-pago para um plano com fatura, a operadora passa a correr o risco de não receber. Este projeto calcula, antes da aprovação, a chance de a pessoa não pagar a primeira fatura.

Feito pela **Squad 02** no Super Hackathon Full Stack Dados & Analytics da PoD Academy, em parceria com a Claro e a Oracle. Ficamos em **3º lugar**. Assumi a liderança da squad no meio do desafio.

## Resultado

| Medida, em meses que o modelo não viu | Valor |
|---|---|
| KS | 0,350 |
| AUC | 0,737 |
| Gini | 47,4% |
| Estabilidade (PSI) | 0,0008 |

O modelo final é a média de três: LightGBM, XGBoost e CatBoost.

![Curva ROC dos modelos](oci-oracle-cloud/artifacts/plots/roc_overlay_oot_20260311_015100.png)

## O que isso muda no negócio

Recusar mais gente derruba a inadimplência, mas também manda embora bons clientes. Na nossa simulação, só o corte mais leve deu ganho:

| Corte do score | Inadimplência entre aprovados | Resultado estimado |
|---|---|---|
| Sem modelo | 21,3% | |
| 300 | 18,4% | + R$ 1,7 milhão |
| 400 | 15,6% | empate |
| 700 | 7,2% | - R$ 32 milhões |

É uma estimativa: usa a mediana da fatura em aberto como valor da perda. A conta completa está na [análise de valor](oci-oracle-cloud/docs/model/business-value-analysis.md).

## Como foi feito

1. **Dados:** mais de 160 milhões de registros em 19 tabelas, entre recargas, pagamentos, faturas e cadastro. A base é anonimizada e não acompanha o código.
2. **Preparação:** camadas bronze, prata e ouro. No fim, 3,9 milhões de linhas, uma por cliente em cada um dos 6 meses, com 402 colunas.
3. **Seleção:** de 357 variáveis candidatas para 110.
4. **Modelos:** cinco algoritmos ajustados e comparados em meses fora do treino.
5. **Operação:** score em lote, monitoramento de mudança nos dados e orquestração com Airflow.

O trabalho começou no Microsoft Fabric e depois foi levado para a Oracle Cloud, com infraestrutura em Terraform. Usamos agentes de IA no desenvolvimento.

## Onde está cada coisa

| Pasta | Conteúdo |
|---|---|
| [`fabric/`](fabric/README.md) | primeira versão, em PySpark e Delta Lake |
| [`oci-oracle-cloud/`](oci-oracle-cloud/README.md) | versão final: scripts, infraestrutura, pesquisa e documentação |
| [`oci-oracle-cloud/docs/model/`](oci-oracle-cloud/docs/model/) | escolha do modelo, cortes, valor e monitoramento |

O ambiente do hackathon foi desligado, então o código serve para leitura e reaproveitamento, não para rodar direto.
