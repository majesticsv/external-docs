---
title: Tickets
sidebar_position: 6
description: Comandos mjsv ticket para abrir, acompanhar, responder, fechar e reabrir chamados de suporte.
---

# Tickets

Os comandos `mjsv ticket` abrem e acompanham chamados de suporte da organização, os mesmos que você
vê no painel.

| Comando | O que faz |
| --- | --- |
| `mjsv ticket categories` | Lista as categorias. O id é exigido para abrir um ticket. |
| `mjsv ticket open --title TITULO --message TEXTO --category CATEGORIA` | Abre um ticket. `--service SERVICO` liga o ticket a um serviço. |
| `mjsv ticket list` | Lista os tickets da organização: id, título, status e categoria. `--service SERVICO` mostra só os de um serviço. |
| `mjsv ticket show TICKET` | Mostra um ticket. |
| `mjsv ticket messages TICKET` | Mostra a conversa do ticket. |
| `mjsv ticket message MENSAGEM` | Mostra uma mensagem pelo id dela. |
| `mjsv ticket reply TICKET "TEXTO"` | Responde um ticket. |
| `mjsv ticket close TICKET` | Fecha um ticket. Pede confirmação. |
| `mjsv ticket reopen TICKET` | Reabre um ticket fechado. |

Para inserir imagens (prints) num ticket, use o painel. Veja
[Abrir um ticket](../../protecao-e-suporte/suporte.md#abrir-um-ticket).

O `ticket list` também aceita paginação e busca (`--page`, `--count`, `--search`; veja
[Listagens](./conta-e-organizacoes.md#listagens-paginacao-e-filtros)).

Assim como nos outros comandos, `--service` recebe o **id do serviço** (a coluna `SERVICE` de
`mjsv vm list` e `mjsv gs list`).

## Exemplos

Abrir um ticket sobre uma VPS:

```bash
mjsv ticket categories
mjsv ticket open --category Ct3bQ --service s4Lm8 \
  --title "VPS sem rede depois do rebuild" \
  --message "Depois de reinstalar com Debian 12 a VPS não responde a ping. Já tentei reiniciar."
```

Acompanhar e responder:

```bash
mjsv ticket list --service s4Lm8
mjsv ticket messages Tk9aS
mjsv ticket reply Tk9aS "Funcionou depois do sync-dhcp-ip, obrigado!"
mjsv ticket close Tk9aS
```
