---
title: Configuração
sidebar_position: 4
description: Arquivos de configuração do mjsv, variáveis de ambiente, flags globais e como escolher a organização padrão.
---

# Configuração

O `mjsv` funciona sem nenhuma configuração além do login. Esta página mostra onde ele guarda o que
precisa e como mudar o comportamento por flag ou variável de ambiente.

## Arquivos {#arquivos}

São dois arquivos, de propósito separados:

| Arquivo | Conteúdo |
| --- | --- |
| `config.toml` | Organização corrente, endereço da API e formato de saída preferido. Não tem segredo: pode ser copiado entre máquinas. |
| `credentials.toml` | A credencial (sessão de login ou chave de API). É criado com permissão `0600`, legível só pelo seu usuário. Não copie nem versione. |

Os dois ficam na pasta de configuração do seu usuário:

| Sistema | Pasta |
| --- | --- |
| Linux | `~/.config/mjsv/` (ou `$XDG_CONFIG_HOME/mjsv/`) |
| macOS | `~/Library/Application Support/mjsv/` |
| Windows | `%APPDATA%\mjsv\` |

Exemplo de `config.toml`:

```toml
org = "Qx7mP"
output = "table"
```

| Chave | Valor |
| --- | --- |
| `org` | Id da organização corrente. Normalmente gravado por `mjsv org use`. |
| `output` | Formato padrão da saída: `table`, `json` ou `yaml`. |
| `api_url` | Endereço da API. Você não precisa mexer nisso. |

## Organização padrão {#organizacao-padrao}

Quase todo comando age dentro de uma organização, que é o mesmo que um
[projeto](../conta/projetos.md) do painel. Para ver as organizações da sua conta e escolher a padrão:

```bash
mjsv org list        # a organização corrente aparece marcada com *
mjsv org use Qx7mP   # grava no config.toml
```

O `mjsv org use` confere se a organização pertence à sua conta antes de gravar.

Para usar outra organização num comando só, sem mudar a padrão, passe `--org`:

```bash
mjsv vm list --org Bf2kR
```

Ordem de prioridade: `--org` vence `MJSV_ORG`, que vence o `config.toml`.

## Flags globais

Valem para qualquer comando e podem vir antes ou depois dele (`mjsv --output json vm list` e
`mjsv vm list --output json` são a mesma coisa).

| Flag | O que faz |
| --- | --- |
| `--org ID` | Usa esta organização em vez da padrão. Também pode vir de `MJSV_ORG`. |
| `--output table\|json\|yaml` | Formato da saída. `json` e `yaml` devolvem a resposta da API sem cor nem enfeite. Padrão: `table`, ou o `output` do `config.toml`. |
| `--print-request` | Mostra a requisição que seria enviada (método, URL, cabeçalhos e corpo) **sem enviá-la**. A credencial nunca é impressa. |
| `-y`, `--yes` | Confirma operações destrutivas sem perguntar. |
| `-v`, `-vv` | Mais log no stderr (`-v` informativo, `-vv` depuração). |
| `--api-url URL` | Usa outro endereço de API. Você não precisa disso no uso normal. |
| `-h`, `--help` | Ajuda do comando. |
| `-V`, `--version` | Versão do `mjsv`. |

## Variáveis de ambiente

| Variável | Efeito |
| --- | --- |
| `MJSV_TOKEN` | Credencial (chave de API ou sessão). Vence o `credentials.toml`. Veja [Autenticação](./autenticacao.md#mjsv-token). |
| `MJSV_ORG` | Organização corrente. Vence o `mjsv org use`; perde para `--org`. |
| `MJSV_API_URL` | Endereço da API. Vence o `config.toml`; perde para `--api-url`. |
| `NO_COLOR` | Sem cores. O resto da formatação continua. |
| `MJSV_NO_BANNER` | Sem banners e ilustrações. Tabelas, cartões e símbolos continuam. |
| `MJSV_ASCII` | Força os desenhos em ASCII mesmo num terminal com Unicode. Os acentos continuam. |
| `TERM=dumb` | Texto simples, sem formatação nenhuma. |

No PowerShell, defina uma variável para a sessão atual com `$env:MJSV_ORG = "ID_DA_ORG"` e apague com
`Remove-Item Env:MJSV_ORG`. No Linux e no macOS, use `export MJSV_ORG=ID_DA_ORG` e `unset MJSV_ORG`.

O script de instalação também lê `MJSV_INSTALL_DIR` e `MJSV_VERSION` (veja
[Instalação](./instalacao.md#opcoes-do-script)).

## Saída no terminal e fora dele

A formatação (cores, tabelas desenhadas, banners) só aparece quando a saída vai para um terminal
interativo. Em pipe, redirecionamento para arquivo ou com `--output json|yaml`, a saída é texto
simples, sempre igual. Perguntas e confirmações nunca são escritas num fluxo redirecionado, então
`mjsv ... > arquivo` não as engole.

Em terminais sem suporte a Unicode, o `mjsv` usa a versão ASCII dos desenhos automaticamente.
