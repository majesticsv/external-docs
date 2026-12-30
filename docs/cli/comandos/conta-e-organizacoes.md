---
title: Conta e organizações
sidebar_position: 1
description: Comandos do mjsv para login, perfil, organizações, membros, cargos, convites, serviços, notificações, chaves SSH e chaves de API.
---

# Conta e organizações

Comandos da sua conta e das organizações de que você participa. Os comandos de organização agem na
[organização corrente](../configuracao.md#organizacao-padrao) (ou na que você passar em `--org`).

:::info Organização é o mesmo que projeto
No CLI, o [projeto](../../conta/projetos.md) do painel se chama **organização**, o nome que usamos
internamente. É a mesma coisa: os comandos `mjsv org`, a opção `--org` e a variável `MJSV_ORG`
agem sobre os seus projetos.
:::

## Conta

| Comando | O que faz |
| --- | --- |
| `mjsv login` | Login com usuário ou e-mail e senha. Com `--token`, usa uma chave de API. Veja [Autenticação](../autenticacao.md). |
| `mjsv logout` | Encerra a sessão no servidor e apaga a credencial local. |
| `mjsv whoami` | Mostra quem está autenticado e a organização corrente. `--full` mostra o perfil completo. |
| `mjsv profile show` | Perfil, saldo e dados de cobrança. |
| `mjsv profile update` | Atualiza nome e dados de cobrança. Só muda o que você informar. |
| `mjsv session list` | Sessões de login da conta. |

O `profile update` aceita `--name`, `--tax-id-type CPF|CNPJ`, `--tax-id`, `--legal-name` e os campos
de endereço de cobrança: `--billing-zip-code`, `--billing-street`, `--billing-number`,
`--billing-complement`, `--billing-district`, `--billing-city-code` (código IBGE do município, 7
dígitos), `--billing-city-name`, `--billing-state` (UF) e `--billing-phone`. Passar `""` limpa um
campo de cobrança. E-mail e senha não mudam por aqui.

```bash
mjsv profile update --tax-id-type CNPJ --tax-id 12345678000195 --legal-name "Acme Jogos LTDA"
```

## Organizações

| Comando | O que faz |
| --- | --- |
| `mjsv org list` | Lista as organizações da conta. A corrente aparece com `*`. |
| `mjsv org use ORG` | Define a organização corrente. |
| `mjsv org create NOME` | Cria uma organização (4 a 32 caracteres). |
| `mjsv org show [ORG]` | Mostra uma organização (padrão: a corrente). |
| `mjsv org rename ORG NOME` | Renomeia a organização. |
| `mjsv org delete ORG` | Apaga a organização. Só o dono pode. Pede que você digite o nome para confirmar. |
| `mjsv org leave ORG` | Sai da organização. O dono não pode sair. Pede confirmação. |
| `mjsv org audit-log` | Registro de auditoria da organização corrente. |

### Membros, cargos e convites

| Comando | O que faz |
| --- | --- |
| `mjsv org member list` | Lista os membros. |
| `mjsv org member add EMAIL` | Adiciona um membro. Quem ainda não tem conta recebe um convite. |
| `mjsv org member remove USUARIO` | Remove um membro (id do usuário). O dono não pode ser removido. |
| `mjsv org member role-add USUARIO --role CARGO` | Dá um cargo a um membro. |
| `mjsv org member role-remove USUARIO --role CARGO` | Tira um cargo de um membro. |
| `mjsv org role list` | Lista os cargos. |
| `mjsv org role flags` | Lista os nomes de permissão aceitos em `--flags`. |
| `mjsv org role create --name NOME --position N --flags A,B` | Cria um cargo. A posição é única na organização; 0 é o dono. |
| `mjsv org role update CARGO` | Muda nome, posição ou permissões (`--flags` ou `--mask` substituem o conjunto inteiro). |
| `mjsv org role delete CARGO` | Apaga um cargo. |
| `mjsv org role swap CARGO_A CARGO_B` | Troca a posição de dois cargos. |
| `mjsv org invite list` | Convites pendentes. |
| `mjsv org invite revoke CONVITE` | Revoga um convite pendente. |

Você não consegue dar a um cargo mais permissões do que o seu próprio cargo tem, nem atribuir um
cargo igual ou acima do seu.

### Serviços contratados

`mjsv org service` cobre todos os serviços da organização (VPS, servidores de jogos, proteção e
outros). O id é o do **serviço**, o mesmo da coluna `SERVICE` de `mjsv vm list` e `mjsv gs list`.

| Comando | O que faz |
| --- | --- |
| `mjsv org service list` | Lista os serviços, com tipo, status e data de cancelamento. |
| `mjsv org service show SERVICO` | Mostra um serviço com a configuração contratada. |
| `mjsv org service rename SERVICO NOME` | Renomeia um serviço (3 a 64 caracteres). |
| `mjsv org service cancel SERVICO --end-of-period` | Cancela ao fim do período já pago. Dá para desfazer. |
| `mjsv org service cancel SERVICO --now` | Cancela na hora e apaga os recursos. **Não tem volta.** |
| `mjsv org service cancel-undo SERVICO` | Desfaz um cancelamento agendado para o fim do período. |

O `cancel` exige `--now` ou `--end-of-period`, aceita `--reason "motivo"` e pede confirmação.

## Notificações

| Comando | O que faz |
| --- | --- |
| `mjsv notification list` | Notificações da organização. Filtros: `--type PAYMENT\|GAME_SERVER\|VPS\|TEAM_ROLES\|ORDERS` e `--unread`. |
| `mjsv notification count` | Quantas não lidas. `--by-type` separa por tipo. |
| `mjsv notification read ID` | Marca uma como lida. |
| `mjsv notification read-all` | Marca todas como lidas. |
| `mjsv notification delete ID` | Apaga uma notificação. |
| `mjsv notification clear-read` | Apaga todas as lidas. |

## Chaves SSH

Chaves SSH públicas da organização, para usar nas VPS (veja `mjsv vm ssh-keys` em
[VPS](./vps.md#sistema-e-acesso)).

| Comando | O que faz |
| --- | --- |
| `mjsv ssh-key list` | Lista as chaves (id, nome, impressão digital). |
| `mjsv ssh-key add --name NOME --file ARQUIVO.pub` | Adiciona uma chave a partir do arquivo da chave **pública**. |
| `mjsv ssh-key delete ID` | Remove uma chave. Pede confirmação. |

## Chaves de API

| Comando | O que faz |
| --- | --- |
| `mjsv token list` | Lista as chaves, sem o segredo. |
| `mjsv token create NOME` | Cria uma chave e imprime o segredo uma única vez. |
| `mjsv token revoke ID` | Revoga uma chave. |

Detalhes em [Autenticação](../autenticacao.md#chaves-de-api).

## Listagens: paginação e filtros {#listagens-paginacao-e-filtros}

Várias listagens (`org audit-log`, `org member list`, `org role list`, `org service list`,
`notification list`, `ticket list`, `product list`) aceitam:

| Flag | O que faz |
| --- | --- |
| `--page N` | Página (começa em 1). |
| `--count N` | Itens por página (até 99). |
| `--search TEXTO` | Busca livre. |
| `--order-by CAMPO` e `--order asc\|desc` | Ordenação. |
| `--filter campo=valor` | Filtro. Também aceita `campo[op]=valor`, com `op` sendo `equals`, `not`, `in`, `notIn`, `lt`, `lte`, `gt`, `gte`, `contains`, `startsWith`, `endsWith` ou `isNull`. Pode repetir. |

## Exemplos

Escolher a organização e conferir:

```bash
mjsv org list
mjsv org use Qx7mP
mjsv whoami
```

Convidar alguém e dar um cargo:

```bash
mjsv org member add joao@example.com
mjsv org role list
mjsv org member list --search joao
mjsv org member role-add Us5vN --role Rl8cA
```

Criar um cargo só de leitura de tickets:

```bash
mjsv org role flags
mjsv org role create --name Suporte --position 5 --flags ticket-view
```

Cancelar um serviço ao fim do período e desfazer depois:

```bash
mjsv org service cancel s4Lm8 --end-of-period --reason "migrando para outro plano"
mjsv org service cancel-undo s4Lm8
```

Adicionar sua chave SSH à organização:

```bash
mjsv ssh-key add --name notebook-ana --file ~/.ssh/id_ed25519.pub
```
