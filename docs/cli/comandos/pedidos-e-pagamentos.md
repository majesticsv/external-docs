---
title: Pedidos e pagamentos
sidebar_position: 5
description: Comandos mjsv para consultar o catálogo, simular preços, criar e pagar pedidos, usar cupons e baixar faturas.
---

# Pedidos e pagamentos

Do catálogo de produtos até a fatura em PDF, tudo pelo terminal. O fluxo é:

1. escolher o produto (`mjsv product list` e `mjsv product get`);
2. simular o preço (`mjsv order quote`);
3. criar o pedido (`mjsv order create`);
4. pagar (`mjsv order pay`);
5. baixar a fatura (`mjsv order invoice`).

## Catálogo

O catálogo é público: `mjsv product` funciona mesmo sem login.

| Comando | O que faz |
| --- | --- |
| `mjsv product list` | Lista os produtos: id, nome, tipo e preço base. Aceita `--search`, `--filter` e paginação. |
| `mjsv product get PRODUTO` | Mostra um produto com os componentes de preço e as opções de cada um. São esses ids que vão em `--option`. |
| `mjsv product isos PRODUTO` | ISOs disponíveis para um produto de VPS. Em produto com mais de uma região, informe `--region` ou `--region-option`. |
| `mjsv product metadata` | Campos de filtro e ordenação aceitos em `product list`. |

```bash
mjsv product list --filter serviceType=VIRTUALMACHINE
```

## Pedidos

| Comando | O que faz |
| --- | --- |
| `mjsv order list` | Lista os pedidos da organização. |
| `mjsv order pending` | Só os pedidos pendentes. |
| `mjsv order show PEDIDO` | Mostra um pedido. |
| `mjsv order quote ...` | Simula um pedido ou uma troca de plano **sem criar nada**: preço, cupom e renovação. |
| `mjsv order create ...` | Cria um pedido. Depois, pague com `order pay`. |
| `mjsv order group PEDIDO PEDIDO...` | Junta 2 ou mais pedidos pendentes (mesma moeda) num só, para pagar de uma vez. |
| `mjsv order pay PEDIDO` | Paga um pedido (veja [Pagamento](#pagamento)). |
| `mjsv order cancel PEDIDO` | Cancela um pedido. Pede confirmação. |
| `mjsv order delete PEDIDO` | Apaga um pedido ainda não pago e devolve o saldo reservado. Pede confirmação. |
| `mjsv order invoice PEDIDO` | Baixa a fatura em PDF (padrão: `fatura-PEDIDO.pdf` na pasta atual; mude com `-o`). A fatura não é a nota fiscal: veja [Nota fiscal](../../pagamentos/faturas.md#nota-fiscal). |
| `mjsv order coupon CODIGO` | Consulta um cupom. A elegibilidade final aparece no `order quote`. |
| `mjsv order metadata` | Campos de filtro e ordenação da listagem de pedidos. |

### Opções de `order quote` e `order create`

| Opção | O que faz |
| --- | --- |
| `--product PRODUTO` | Id do produto. |
| `--option COMPONENTE=VALOR` | Uma opção escolhida. O id do componente vem de `product get`; o valor é o id da opção ou um número, se o componente for contínuo. Repita para cada componente. |
| `--currency MOEDA` | Moeda, padrão `BRL`. |
| `--coupon CODIGO` | Cupom de desconto. Não vale para troca de plano. |
| `--wallet CENTAVOS` | Quanto do saldo da carteira usar, em centavos. No `create`, pede confirmação. |
| `--service SERVICO` | Troca o plano deste serviço em vez de contratar um novo. |
| `-f`, `--file ARQUIVO` | Corpo completo em JSON (`-` lê da entrada padrão), para pedidos com vários itens. Não combina com `--product`, `--option`, `--service`, `--coupon` nem `--wallet`. |

### Trocar de plano {#trocar-de-plano}

Para mudar os recursos de um serviço (por exemplo, vCPU e memória de uma VPS), simule e crie um
pedido com `--service`:

```bash
mjsv product get Vb6nQ
mjsv order quote  --service s4Lm8 --product Vb6nQ --option Cp1aB=Op9xY --option Cp2cD=8
mjsv order create --service s4Lm8 --product Vb6nQ --option Cp1aB=Op9xY --option Cp2cD=8
```

## Pagamento {#pagamento}

| Comando | O que faz |
| --- | --- |
| `mjsv payment methods` | Formas de pagamento disponíveis. |
| `mjsv order pay PEDIDO` | Gera o pagamento e mostra a URL para você abrir no navegador (padrão: `--method MercadoPago`). |
| `mjsv order pay PEDIDO --method Balance` | Paga tudo com o saldo da carteira, na hora. Pede confirmação. |
| `mjsv order pay PEDIDO --use-balance` | Usa o saldo da carteira para cobrir parte do valor e paga o resto pelo método escolhido. Pede confirmação. |

Os valores aceitos em `--method` são os que `mjsv payment methods` lista. As formas de pagamento do
painel estão em [Contratar e pagar](../../pagamentos/contratar.md#formas-de-pagamento).

## Exemplos

Contratar uma VPS:

```bash
mjsv product list --filter serviceType=VIRTUALMACHINE
mjsv product get Vb6nQ
mjsv order quote  --product Vb6nQ --option Cp1aB=Op9xY --option Cp2cD=4
mjsv order create --product Vb6nQ --option Cp1aB=Op9xY --option Cp2cD=4
mjsv order pay Pw2dK
```

Pagar dois pedidos pendentes de uma vez:

```bash
mjsv order pending
mjsv order group Pw2dK Pw2dL
mjsv order pay Pw3eM
```

Baixar a fatura:

```bash
mjsv order invoice Pw2dK -o ~/Documentos/fatura-majestic.pdf
```
