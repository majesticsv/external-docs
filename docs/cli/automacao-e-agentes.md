---
title: Automação e agentes de IA
sidebar_position: 6
description: Como usar o mjsv em scripts, no CI (GitHub Actions) e com agentes de IA como Claude Code e Codex.
---

# Automação e agentes de IA

Os mesmos comandos que você usa no terminal servem para scripts, pipelines de CI e agentes de IA que
rodam comandos num terminal, como Claude Code, Codex e similares. Esta página reúne o que muda
quando não há uma pessoa digitando.

O `mjsv` é a forma suportada de automatizar a Majestic. A API por trás dele é a mesma do painel e não
é uma API pública com contrato estável; por isso, prefira chamar o `mjsv` a chamar a API diretamente.

## Credencial: uma chave de API por uso

Em automação, use uma [chave de API](./autenticacao.md#chaves-de-api) na variável `MJSV_TOKEN`, e
não o `mjsv login`. A variável vence qualquer arquivo, então nada precisa ser gravado em disco.

```bash
mjsv token create ci-deploy
```

Guarde o segredo no gerenciador de segredos do seu CI. Com o [GitHub CLI](https://cli.github.com/),
dá para criar a chave e gravar o segredo no repositório sem ele aparecer na tela:

```bash
mjsv token create ci-deploy --output json | jq -r .token | gh secret set MJSV_TOKEN
```

Boas práticas:

- uma chave para cada pipeline, máquina ou agente, com um nome que diga onde ela está;
- revogue com `mjsv token revoke ID` quando não precisar mais, ou se ela vazar;
- a chave age em nome da conta que a criou. Para limitar o que uma automação pode fazer, crie uma
  conta só para ela, adicione essa conta à organização com um cargo restrito
  (`mjsv org role create` e `mjsv org member role-add`) e gere a chave logado com ela.

## Saída para máquina: `--output json`

Com `--output json` (ou `--output yaml`), o `mjsv` imprime a resposta da API como ela veio, sem
cores, tabelas ou banners. Erros e avisos vão para o stderr, então o stdout fica só com o JSON.

```bash
# ids de serviço de todas as VPS da organização
mjsv vm list --output json | jq -r '.data[].serviceId'

# estado de energia de cada uma
for svc in $(mjsv vm list --output json | jq -r '.data[].serviceId'); do
  echo "== $svc"
  mjsv vm power "$svc" --output json
done
```

No PowerShell, o `ConvertFrom-Json` faz o papel do `jq`:

```powershell
# ids de serviço de todas as VPS da organização
(mjsv vm list --output json | ConvertFrom-Json).data.serviceId

# estado de energia de cada uma
foreach ($svc in (mjsv vm list --output json | ConvertFrom-Json).data.serviceId) {
  "== $svc"
  mjsv vm power $svc --output json
}
```

Os campos do JSON são os da API e podem mudar entre versões. Em pipelines, fixe a versão do `mjsv`
na instalação (`--version vX.Y.Z`) e trate campos ausentes.

Se você quer JSON sempre, grave `output = "json"` no [`config.toml`](./configuracao.md#arquivos).

## Sem perguntas: `--yes`

Fora de um terminal interativo, o `mjsv` nunca fica esperando resposta: se um comando precisaria
perguntar algo, ele falha na hora com uma mensagem dizendo o que fazer. Isso vale para:

- **confirmações** de comandos destrutivos (`vm rebuild`, `gs file rm`, `order cancel`...): passe
  `--yes` (ou `-y`). Com `--output json|yaml`, o `--yes` é obrigatório nesses comandos mesmo num
  terminal;
- **login**: `mjsv login` precisa de terminal. Use `MJSV_TOKEN`.

Quando um comando falha, o `mjsv` escreve o erro no stderr e sai com código diferente de zero, então
`set -e` no shell e os passos do CI param no erro.

## Conferir antes de mandar: `--print-request`

`--print-request` mostra a requisição que o comando faria (método, URL, cabeçalhos e corpo) e
**não envia nada**. A credencial nunca é impressa.

```console
$ mjsv vm firewall add s4Lm8 --action allow --protocol udp --ports 27015-27020 --print-request
POST https://courtyard-api.mjsv.io/vm/s4Lm8/firewall/rules
Authorization: Bearer <omitido>
MJSV-TargetId: s4Lm8
MJSV-TargetType: VIRTUALMACHINE

{
  "action": "allow",
  "portEnd": 27020,
  "portStart": 27015,
  "protocol": "udp"
}
```

É útil para revisar o que um script ou agente vai fazer antes de deixar rodar de verdade, e para
entender um erro 403 (veja [Solução de problemas](./solucao-de-problemas.md)).

## Logs limpos

Fora de um terminal (pipe, arquivo, CI) a saída já é texto simples. Se o seu ambiente simula um
terminal e você quer logs sem cor nem banner, defina:

```bash
export NO_COLOR=1
export MJSV_NO_BANNER=1
```

## GitHub Actions

Exemplo de job que instala uma versão fixa do `mjsv` e reinicia um servidor de jogo depois do
deploy. O segredo `MJSV_TOKEN` é a chave criada acima.

```yaml
jobs:
  reiniciar:
    runs-on: ubuntu-latest
    steps:
      - name: Instalar o mjsv
        run: |
          curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh \
            | sh -s -- --prefix "$HOME/.local/bin" --version v0.3.1
          echo "$HOME/.local/bin" >> "$GITHUB_PATH"

      - name: Reiniciar o servidor de jogo
        env:
          MJSV_TOKEN: ${{ secrets.MJSV_TOKEN }}
        run: mjsv gs restart Hn3wT --output json
```

Para comandos que agem na organização (como `vm list`), defina também `MJSV_ORG` com o id da
organização, ou passe `--org`. O id da organização não é segredo: guarde numa variável do repositório
(`gh variable set MJSV_ORG`) e leia com `${{ vars.MJSV_ORG }}`.

Para rodar um job em horário fixo, sem depender de deploy, use `on: schedule`. O horário do cron do
GitHub Actions é em UTC:

```yaml
on:
  schedule:
    - cron: "0 8 * * *"   # todo dia às 8h UTC (5h em Brasília)
  workflow_dispatch:       # permite rodar na mão pela aba Actions

jobs:
  energia:
    runs-on: ubuntu-latest
    env:
      MJSV_TOKEN: ${{ secrets.MJSV_TOKEN }}
      MJSV_ORG: ${{ vars.MJSV_ORG }}
    steps:
      # instale o mjsv como no exemplo acima
      - run: |
          for svc in $(mjsv vm list --output json | jq -r '.data[].serviceId'); do
            mjsv vm power "$svc" --output json
          done
```

Para tarefas dentro de um servidor de jogo, como reiniciar todo dia, prefira os
[agendamentos](../servidores-de-jogos/agendamentos.md) do próprio servidor: eles não precisam de CI
nem de chave de API.

## Agentes de IA

Agentes de código que executam comandos num terminal, como Claude Code e Codex, usam o `mjsv` como
qualquer outro CLI: leem o `--help`, rodam os comandos e interpretam a saída. Algumas dicas para
fazer isso com segurança:

- **Dê ao agente a própria chave.** Crie uma chave só para ele (`mjsv token create agente-claude`),
  exporte em `MJSV_TOKEN` no terminal onde o agente roda e revogue quando terminar.
- **Peça JSON.** Com `--output json` o agente lê a resposta sem depender da tabela.
- **Revise antes de mudar algo.** Peça ao agente para rodar com `--print-request` antes de qualquer
  comando que altera recursos e para não usar `--yes` sem a sua aprovação.
- **Explique os ids.** VPS e servidores de jogos usam o id do serviço, não o id da VM.

Você pode colocar essas regras no arquivo de instruções do agente (`AGENTS.md`, `CLAUDE.md` ou
equivalente) do seu projeto:

```markdown
## Majestic (mjsv)

- Use o CLI `mjsv` para consultar e gerenciar a infraestrutura na Majestic.
  Ajuda: `mjsv --help` e `mjsv <comando> --help`.
- Leia dados sempre com `--output json`.
- VPS e servidores de jogos são identificados pelo id do serviço
  (coluna SERVICE de `mjsv vm list` / `mjsv gs list`, campo `serviceId` no JSON).
- Antes de qualquer comando que altere algo, rode com `--print-request` e mostre a requisição.
- Nunca use `--yes` sem a minha confirmação.
```
