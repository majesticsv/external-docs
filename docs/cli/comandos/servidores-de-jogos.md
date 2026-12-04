---
title: Servidores de jogos
sidebar_position: 4
description: Comandos mjsv gs para energia, arquivos, bancos de dados, agendamentos, variáveis de inicialização, add-ons e modpacks dos seus servidores de jogos.
---

# Servidores de jogos

Os comandos `mjsv gs` gerenciam os seus servidores de jogos.

:::warning Use o id do serviço
Como nas VPS, os comandos recebem o **id do serviço**: a coluna `SERVICE` de `mjsv gs list`.
:::

## Servidor

| Comando | O que faz |
| --- | --- |
| `mjsv gs list` | Lista os servidores da organização: `SERVICE`, nome e estado. |
| `mjsv gs show SERVICO` | Detalhes de um servidor. |
| `mjsv gs start SERVICO` | Liga o servidor. |
| `mjsv gs stop SERVICO` | Para o servidor. |
| `mjsv gs restart SERVICO` | Reinicia o servidor. |
| `mjsv gs kill SERVICO` | Mata o processo sem salvar. Pede confirmação. |
| `mjsv gs reinstall SERVICO` | Roda de novo o script de instalação. Pede confirmação. |
| `mjsv gs metadata SERVICO` | Metadados do servidor. |
| `mjsv gs sftp SERVICO` | Credenciais de SFTP. Veja [Arquivos e SFTP](../../servidores-de-jogos/arquivos-e-sftp.md#sftp). |
| `mjsv gs startup SERVICO --env CHAVE=VALOR` | Altera variáveis de inicialização do servidor. Repita `--env` para várias. |
| `mjsv gs by-service SERVICO` | Mostra o servidor a partir do id de serviço de um pedido, sem precisar saber o tipo do recurso. |

## Arquivos

Os caminhos são absolutos dentro do servidor (por exemplo, `/plugins`).

| Comando | O que faz |
| --- | --- |
| `mjsv gs file ls SERVICO [PASTA]` | Lista uma pasta (padrão: `/`). |
| `mjsv gs file cat SERVICO CAMINHO` | Mostra o conteúdo de um arquivo de texto. |
| `mjsv gs file download SERVICO CAMINHO` | Mostra um link temporário para baixar o arquivo. |
| `mjsv gs file upload SERVICO LOCAL REMOTO` | Envia um arquivo do seu computador. `REMOTO` é o caminho de destino com o nome do arquivo. |
| `mjsv gs file mv SERVICO PASTA ATUAL NOVO` | Renomeia um arquivo ou pasta dentro de `PASTA`. |
| `mjsv gs file mkdir SERVICO PASTA NOME` | Cria uma pasta dentro de `PASTA`. |
| `mjsv gs file compress SERVICO PASTA ITEM...` | Compacta itens de uma pasta. |
| `mjsv gs file decompress SERVICO PASTA ARQUIVO` | Descompacta um arquivo na própria pasta. |
| `mjsv gs file rm SERVICO PASTA ITEM...` | Apaga arquivos ou pastas. Pede confirmação. |

## Bancos de dados

| Comando | O que faz |
| --- | --- |
| `mjsv gs databases SERVICO` | Lista os bancos do servidor. |
| `mjsv gs db create SERVICO NOME` | Cria um banco. A senha aparece só nesta resposta. |
| `mjsv gs db password SERVICO NOME` | Mostra a senha de um banco. A consulta fica no registro de auditoria. |
| `mjsv gs db delete SERVICO NOME` | Apaga um banco. Pede confirmação. |

## Agendamentos

| Comando | O que faz |
| --- | --- |
| `mjsv gs schedules SERVICO` | Lista os agendamentos. |
| `mjsv gs schedule show SERVICO AGENDAMENTO` | Mostra um agendamento e as tarefas dele. |
| `mjsv gs schedule create SERVICO --name NOME --cron "EXPRESSAO"` | Cria um agendamento. `--only-online` só roda com o servidor ligado; `--disabled` cria desativado. |
| `mjsv gs schedule edit SERVICO AGENDAMENTO` | Muda só o que você informar: `--name`, `--cron`, `--enabled true\|false`, `--only-online true\|false`. |
| `mjsv gs schedule delete SERVICO AGENDAMENTO` | Apaga um agendamento. Pede confirmação. |
| `mjsv gs schedule task add SERVICO AGENDAMENTO --action ACAO --payload VALOR` | Adiciona uma tarefa. |
| `mjsv gs schedule task edit SERVICO AGENDAMENTO TAREFA` | Muda só os campos informados de uma tarefa. |
| `mjsv gs schedule task delete SERVICO AGENDAMENTO TAREFA` | Apaga uma tarefa. Pede confirmação. |

O `--cron` usa 5 campos: minuto, hora, dia do mês, mês e dia da semana. Nas tarefas, `--action command`
envia um comando ao console (o `--payload` é o comando) e `--action power` executa uma ação de
energia. `--offset N` espera N segundos depois da tarefa anterior e `--continue-on-failure` segue
para a próxima tarefa mesmo se esta falhar. Todas as opções estão em
`mjsv gs schedule task add --help`.

## Add-ons e modpacks

O catálogo de add-ons (mods e plugins) e de modpacks é consultado por jogo, como `minecraft`.

| Comando | O que faz |
| --- | --- |
| `mjsv gs addon search JOGO TEXTO` | Pesquisa add-ons no catálogo. |
| `mjsv gs addon categories JOGO` | Categorias de add-ons. |
| `mjsv gs addon show JOGO PROVEDOR PROJETO` | Detalhes de um add-on (provedor como `modrinth`). |
| `mjsv gs addon versions JOGO PROVEDOR PROJETO` | Versões de um add-on. |
| `mjsv gs addon installed SERVICO` | Add-ons do servidor: instalados e pendentes. |
| `mjsv gs addon install SERVICO --provider PROVEDOR --project PROJETO` | Adiciona um add-on ao servidor. Sem `--version`, acompanha a versão compatível mais recente. |
| `mjsv gs addon remove SERVICO ARQUIVO` | Remove um add-on pelo nome do arquivo (como aparece em `addon installed`). Pede confirmação. |
| `mjsv gs addon check-updates SERVICO` | Atualiza a lista de atualizações disponíveis do servidor. |
| `mjsv gs modpack search JOGO TEXTO` | Pesquisa modpacks. |
| `mjsv gs modpack show JOGO PROVEDOR MODPACK` | Detalhes de um modpack. |

Os comandos de catálogo aceitam `--param CHAVE=VALOR` para filtros extras, como
`--param minecraft_version=1.21` ou `--param modloader=fabric`. Também existem
`addon resolve|lookup|updates` e `modpack resolve|lookup`, que recebem um corpo JSON com `--file`
(ou `--file -` para ler da entrada padrão).

:::note
O `addon install` só muda a lista de add-ons desejados. O arquivo é baixado pelo servidor na próxima
inicialização: reinicie o servidor para o add-on entrar.
:::

### Configuração do jogo no catálogo

| Comando | O que faz |
| --- | --- |
| `mjsv gs setup JOGO` | Passos de configuração do jogo. |
| `mjsv gs fields JOGO` | Campos configuráveis do jogo. |
| `mjsv gs options JOGO CAMPO` | Opções de um campo. Aceita `--param CHAVE=VALOR`. |

## Exemplos

Reiniciar um servidor:

```bash
mjsv gs list
mjsv gs restart Hn3wT
```

Enviar um plugin e conferir:

```bash
mjsv gs file upload Hn3wT ./LuckPerms.jar /plugins/LuckPerms.jar
mjsv gs file ls Hn3wT /plugins
mjsv gs restart Hn3wT
```

Avisar os jogadores e reiniciar todo dia às 5h:

```bash
mjsv gs schedule create Hn3wT --name "Reinício diário" --cron "0 5 * * *"
mjsv gs schedules Hn3wT
mjsv gs schedule task add Hn3wT Sc4mV --action command --payload "say Reiniciando em 1 minuto"
mjsv gs schedule task add Hn3wT Sc4mV --action power --payload restart --offset 60
```

Instalar um mod do Modrinth:

```bash
mjsv gs addon search minecraft "sodium" --param modloader=fabric
mjsv gs addon install Hn3wT --provider modrinth --project AANobbMI   # id do projeto, visto no search
mjsv gs restart Hn3wT
```
