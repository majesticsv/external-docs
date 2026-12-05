---
sidebar_position: 3
title: Renovação e atraso
description: Como funciona o ciclo mensal, quando a fatura de renovação aparece e o que acontece se ela não for paga.
---

# Renovação e atraso

## O ciclo mensal

Os serviços são **mensais e sem fidelidade**. O vencimento se repete no mesmo dia de cada mês. Em meses que não
têm esse dia, por exemplo o dia 31, o vencimento cai no último dia do mês.

Você vê o plano, o valor e o **Próximo vencimento** de cada serviço na aba **Configurações** do serviço, em
**Plano e cobrança**.

## A renovação não é automática

Nada é cobrado sozinho no seu cartão. **7 dias antes do vencimento**, a fatura de renovação aparece em
**Faturas**, e você paga quando quiser até a data de vencimento.

Pagou antes do vencimento? O novo mês começa no dia do vencimento, sem perder nenhum dia do mês atual.

O valor da renovação é o preço vigente do plano. Reajustes são avisados com pelo menos 30 dias de antecedência e
só valem a partir do ciclo seguinte ao aviso.

### Cupom na renovação

A fatura de renovação chega sempre com o preço cheio: nenhum desconto entra sozinho. Se você tem um cupom que vale
na renovação, aplique o código na própria fatura, antes de pagar. Pode ser o cupom com que você contratou o
serviço, enquanto ainda houver meses de desconto, ou um cupom de renovação divulgado pela Majestic.

1. Em **Faturas**, abra a fatura de renovação e clique em **Pagar**.
2. Clique em **Tem um cupom de desconto?**, digite o código e clique em **Aplicar**.

O total é recalculado na hora. Repita a cada mês: o desconto vale só para a fatura em que você aplicou o código.
Para ver qual cupom o serviço tem e por quantas renovações ainda dá para usá-lo, abra o serviço em
**Configurações** → **Plano e cobrança**.

- Cada fatura aceita um cupom só.
- Fatura agrupada não aceita cupom: desfaça o agrupamento antes. Veja [Faturas](./faturas.md).
- Se você já tinha começado a pagar (PIX, boleto ou cartão), esse pagamento é cancelado quando o cupom entra, e
  o saldo reservado volta para a conta. Pague de novo, com o valor novo.
- Serviços com valor negociado não aceitam cupom.

## Se a fatura não for paga

| Quando | O que acontece |
| --- | --- |
| **No dia do vencimento** | Você recebe um aviso por e-mail e no painel. |
| **A partir do 3º dia de atraso** | O serviço é **suspenso**: servidores de jogos são bloqueados e VPS são desligadas. **Os dados são mantidos.** Ao pagar a fatura, o serviço volta. |
| **A partir do 7º dia de atraso** | O serviço é **cancelado**, e **todos os dados são excluídos de forma definitiva**, inclusive arquivos, discos e IPs. |

:::danger

A exclusão do 7º dia não tem volta. Os planos não incluem backup, então não dá para recuperar os dados depois.
Se não for renovar, salve seus arquivos antes.

:::

Durante o atraso, o cartão do serviço em **Serviços** mostra **Em atraso**, e a fatura avisa: "Este pedido está
vencido. Efetue o pagamento antes da suspensão automática do serviço."

## Não quer renovar?

Em vez de deixar a fatura vencer, [agende o cancelamento para o fim do período](./cancelamento.md). O serviço
continua no ar até o último dia pago e é encerrado sem pendências.
