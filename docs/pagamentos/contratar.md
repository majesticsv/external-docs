---
sidebar_position: 1
title: Contratar e pagar
description: Etapas do checkout, cupons, formas de pagamento e o que acontece depois do pagamento.
---

# Contratar e pagar

## O checkout

A contratação começa em [mjsv.io/services](https://mjsv.io/services), ou no botão **Novo serviço** dentro de um
projeto. São quatro etapas:

1. **Serviço e Produto**: o tipo de serviço e o plano.
2. **Configuração**: a região (Ryzen ou Xeon) e as opções do plano. Na VPS, também o sistema operacional.
3. **Autenticação**: entrar na conta ou criar uma.
4. **Projeto**: em qual projeto o serviço vai ficar. Na VPS, também a rede privada (VPC).

O **Resumo do Pedido**, ao lado, mostra o valor. Clique em **Finalizar Compra** para gerar o pedido.

:::info

Cada projeto pode ter só um pedido de contratação em aberto por vez. Se já existir um, o checkout mostra
**Pedido ativo encontrado**, e você escolhe entre pagar o pedido existente ou **Excluir e criar novo**.

:::

## Cupons

Digite o código em **Tem um cupom?**, no **Resumo do Pedido**, antes de finalizar a compra. Depois que o
pedido é criado, o cupom fica fixo nele (**Cupom aplicado**) e não dá mais para trocar.

Alguns cupons também descontam as renovações do serviço. Nesse caso, você aplica o código de novo em cada fatura
de renovação: veja [Cupom na renovação](./renovacao-e-atraso.md#cupom-na-renovação).

## Formas de pagamento

Na tela do pedido, escolha o **Tipo de Pagamento**:

- **PIX**
- **Boleto**
- **Cartão de Crédito**
- **Cartão de Débito**

Se houver mais de uma opção para o tipo escolhido, escolha também o **Provedor de Pagamento**.

Se você tem [saldo](../conta/minha-conta.md#saldo), ative **Utilizar saldo da carteira**. O saldo cobre o pedido
inteiro ou só uma parte, e o restante é pago pela forma escolhida.

:::warning

Para pagar, a conta precisa ter **CPF ou CNPJ** cadastrado em **Minha conta** → **Dados Fiscais**. Sem isso, o
checkout pede os dados antes de continuar.

:::

## Depois do pagamento

Ao voltar do pagamento, a página mostra **Verificando pagamento** e, em seguida, **Pagamento confirmado**. PIX e
cartão costumam ser confirmados em instantes. O boleto leva o prazo de compensação do banco.

Com o pagamento confirmado, a ativação do serviço começa sozinha. Enquanto isso, o serviço aparece em
**Serviços** como **Aguardando entrega** ou **Instalando…**.

Pedidos de contratação que não forem pagos são cancelados automaticamente em até 24 horas.
