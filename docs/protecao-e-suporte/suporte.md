---
sidebar_position: 2
title: Suporte
description: Como abrir e acompanhar tickets de suporte, e os outros canais de atendimento.
---

# Suporte

O atendimento é em português, por ticket no painel, no [Discord](https://discord.gg/DTtEnAfBac) ou pelo e-mail
[contato@mjsv.io](mailto:contato@mjsv.io).

Antes de abrir um ticket por instabilidade, veja [status.mjsv.io](https://status.mjsv.io): lá aparecem a
disponibilidade dos serviços, as manutenções e os incidentes em andamento.

## Abrir um ticket

1. No projeto, abra **Suporte** no menu lateral e clique em **Novo ticket**. Também dá para usar o atalho
   **Abrir ticket**, na **Visão geral** do projeto.
2. Preencha:
   - **Título do ticket**: um resumo curto do problema.
   - **Categoria**: o assunto do ticket.
   - **Serviço** (opcional): o serviço afetado. Escolha sempre que o problema for num servidor específico.
   - **Descrição**: o que aconteceu, quando, e o que você já tentou.
3. Envie.

![Formulário Criar novo ticket, com título, categoria, serviço e descrição](./img/novo-ticket.png)

Na descrição, você pode inserir imagens (PNG, JPG, GIF ou WebP, de até 5 MB cada). Outros tipos de
anexo não são aceitos. Para logs longos, cole o trecho relevante no texto.

Para abrir tickets, você precisa da permissão **Abrir chamados**. Para ver e responder os tickets do projeto,
**Ver e responder chamados**.

:::tip Um bom ticket é resolvido mais rápido

Diga o serviço, o horário aproximado, a mensagem de erro exata e os passos para reproduzir. Uma captura de tela
ajuda muito.

:::

## Acompanhar

A lista em **Suporte** mostra todos os tickets do projeto. Dentro do ticket, a **Conversa** traz as mensagens,
e você responde com **Enviar**. Ao lado ficam os **Detalhes** do ticket.

| Status | Quer dizer |
| --- | --- |
| **Aberto** | Ticket recebido. |
| **Aguardando suporte** | A próxima resposta é nossa. |
| **Aguardando usuário** | Respondemos e estamos esperando você. |
| **Fechado pelo usuário** | Você fechou o ticket. |
| **Fechado pelo suporte** | Nossa equipe encerrou o ticket. |

Resolveu? Use **Fechar ticket**.

## Pelo terminal

O CLI também abre e responde tickets. Veja [`mjsv ticket`](../cli/comandos/tickets.md).
