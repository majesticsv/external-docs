---
sidebar_position: 2
title: Arquivos e SFTP
description: Como editar, enviar, baixar, compactar, apagar e fazer cópias dos arquivos do servidor pelo navegador, por SFTP (FileZilla, WinSCP, Cyberduck, terminal) ou pelo CLI.
---

# Arquivos e SFTP

Você tem três formas de mexer nos arquivos do servidor: o gerenciador de arquivos do painel, no navegador; o
SFTP, com um programa no seu computador; e o [CLI `mjsv`](#pelo-cli), no terminal. Para todas, você precisa da
permissão **Gerenciar arquivos**.

| Tarefa | Painel | SFTP | CLI |
| --- | --- | --- | --- |
| Editar um arquivo de configuração | ✅ editor embutido | Abre no editor do seu computador | `file cat` só mostra |
| Enviar poucos arquivos | ✅ | ✅ | ✅ `file upload` |
| Enviar muitos arquivos ou arquivos grandes | Até 100 MB por arquivo | ✅ recomendado | — |
| Baixar o mundo inteiro | Compacte e baixe | ✅ | `file compress` + `file download` |
| Compactar e descompactar | **Arquivar** compacta | — | ✅ `file compress` e `file decompress` |

## Gerenciador de arquivos

A aba **Arquivos** mostra as pastas do servidor e abre os arquivos de texto num editor de código.

| Ação | Como |
| --- | --- |
| Criar | **Novo arquivo** ou **Nova pasta**. |
| Enviar | **Enviar arquivos/pasta**. Cada arquivo pode ter até **100 MB**. |
| Editar | Clique no arquivo para abrir no editor. Salve com **Ctrl+S** (**⌘+S** no Mac). |
| Encontrar | **Ctrl+P** (**⌘+P** no Mac) abre a busca de arquivos pelo nome. |
| Organizar | **Renomear**, **Mover**, **Excluir** e **Copiar caminho**. |
| Baixar | **Baixar**. |
| Compactar | **Arquivar** gera um arquivo compactado com os itens selecionados. |

![Aba Arquivos, com o explorador de pastas à esquerda e o editor à direita](./img/arquivos.png)

:::warning Cuidado ao excluir

Não conte com recuperar arquivos excluídos, pelo painel, por SFTP ou pelo CLI: os planos não incluem backup.
Antes de apagar uma pasta importante, como a do mundo, faça uma [cópia](#cópias-de-segurança).

:::

## SFTP

Para enviar muitos arquivos, ou arquivos grandes, o SFTP é mais prático do que o navegador. Arquivos com mais de
**100 MB** não podem ser enviados pelo painel: use o SFTP.

### Dados de conexão

No painel do servidor, abra a aba **SFTP**. Em **Detalhes de conexão** estão o **Usuário** e o **Host**. Clique
em **Mostrar** para ver cada um, ou no botão ao lado para copiar.

![Aba SFTP com os campos Usuário e Host em Detalhes de conexão](./img/sftp.png)

Num programa de SFTP, use:

- **Protocolo:** SFTP. Não use FTP nem FTPS;
- **Host** e **porta:** o **Host** vem no formato `sftp://endereço:porta`. Use o endereço no campo de host
  e o número depois dos dois-pontos no campo de porta;
- **Usuário:** o que aparece em **Usuário**, copiado exatamente como está, com o ponto e o código no final;
- **Senha:** a mesma senha que você usa para entrar no painel.

Pelo CLI, `mjsv gs sftp SERVICO` mostra os mesmos dados.

:::info

O usuário de SFTP é diferente em cada servidor, por causa do código no final. Se você tem mais de um servidor,
use o usuário da aba **SFTP** de cada um. Se você trocar a senha da sua conta, use a senha nova também no SFTP.

:::

### FileZilla

O [FileZilla](https://filezilla-project.org/) funciona no Windows, no macOS e no Linux.

1. Abra **Arquivo > Gerenciador de Sites** e clique em **Novo site**.
2. Em **Protocolo**, escolha **SFTP - SSH File Transfer Protocol**.
3. Preencha **Host** e **Porta** com as duas partes do **Host** da aba SFTP.
4. Em **Tipo de logon**, escolha **Normal** e preencha **Usuário** e **Senha**.
5. Clique em **Conectar**. Na primeira vez, o FileZilla mostra a chave do servidor: marque **Sempre confiar neste
   host** e clique em **OK**.

![Correspondência entre os campos Host e Usuário da aba SFTP e os campos Host, Porta, Usuário e Senha do Gerenciador de Sites do FileZilla](./img/filezilla-sftp.png)

*Ilustração com dados de exemplo.*

Do lado esquerdo fica o seu computador; do direito, o servidor. Arraste arquivos de um lado para o outro para
enviar ou baixar. Clique com o botão direito num arquivo do servidor para **Excluir**, **Renomear** ou
**Ver/Editar**: o FileZilla abre o arquivo no seu editor e pergunta se deve enviar de volta quando você salvar.

### WinSCP

O [WinSCP](https://winscp.net/) é para Windows.

1. Na janela de login, escolha **SFTP** em **Protocolo**.
2. Preencha **Nome do host**, **Porta**, **Usuário** e **Senha** como acima e clique em **Salvar**, para guardar
   o site, e depois em **Login**.
3. Aceite a chave do servidor na primeira conexão.

Para editar um arquivo, dê dois cliques nele: o WinSCP abre no editor e envia de volta a cada vez que você
salvar. **F5** atualiza a lista, **Delete** apaga e **Ctrl+Alt+S** (**Comandos > Sincronizar**) deixa uma pasta
local igual à do servidor, bom para cópias de segurança.

### Cyberduck

O [Cyberduck](https://cyberduck.io/) funciona no macOS e no Windows. Clique em **Abrir conexão**, escolha
**SFTP (SSH File Transfer Protocol)** e preencha **Servidor**, **Porta**, **Nome de usuário** e **Senha**. Para
editar, selecione o arquivo e use **Editar** na barra de ferramentas.

### Terminal

Pelo terminal (Linux, macOS ou PowerShell no Windows), o comando é:

```bash
sftp -P PORTA USUARIO@ENDERECO
```

Dentro do `sftp`, `put arquivo` envia, `get arquivo` baixa, `ls` lista, `cd` muda de pasta, `rm` apaga e `exit`
sai. Para pastas inteiras, use `put -r pasta` e `get -r pasta`.

## Pelo CLI

O [`mjsv`](../cli/index.md) mexe nos arquivos sem programa de SFTP. Os caminhos são absolutos dentro do servidor
e `SERVICO` é o id da coluna `SERVICE` de `mjsv gs list`. A lista completa está em
[Servidores de jogos (CLI)](../cli/comandos/servidores-de-jogos.md#arquivos).

```bash
mjsv gs file ls SERVICO /plugins                          # listar
mjsv gs file cat SERVICO /server.properties               # ver um arquivo de texto
mjsv gs file upload SERVICO ./LuckPerms.jar /plugins/LuckPerms.jar   # enviar
mjsv gs file download SERVICO /logs/latest.log            # link temporário para baixar
mjsv gs file mkdir SERVICO / backups                      # criar a pasta /backups
mjsv gs file mv SERVICO /plugins velho.jar novo.jar       # renomear
mjsv gs file compress SERVICO / world                     # compactar a pasta world
mjsv gs file decompress SERVICO / mapa.zip                # descompactar
mjsv gs file rm SERVICO /plugins velho.jar                # apagar (pede confirmação)
```

## Cópias de segurança

:::tip Faça suas cópias

Os planos não incluem backup. De tempos em tempos, guarde uma cópia do mundo e das configurações no seu
computador.

:::

O que copiar depende do jogo, mas em geral são a pasta do mundo (no Minecraft, `world`, `world_nether` e
`world_the_end`), os arquivos de configuração (como `server.properties`) e as pastas de plugins ou mods com as
configurações deles. Se o servidor usa um [banco de dados](./banco-de-dados.md#cópia-do-banco), copie o banco
também.

- **Pelo painel:** selecione os itens, clique em **Arquivar** e depois em **Baixar** no arquivo gerado. Apague o
  arquivo compactado do servidor depois de baixar, para não ocupar o disco.
- **Por SFTP:** baixe as pastas com o FileZilla, o WinSCP (**Sincronizar**) ou o `sftp` (`get -r`). Para um mundo
  consistente, pare o servidor antes ou rode `save-all` no [console](./visao-geral.md#console).
- **Pelo CLI:** `mjsv gs file compress` seguido de `mjsv gs file download` no arquivo gerado.

Antes de [reinstalar o servidor](./configuracoes.md#reinstalar-o-servidor), trocar de modpack ou mexer em muitos
mods, faça uma cópia.

Para restaurar, pare o servidor e envie os arquivos da cópia por SFTP, por cima dos atuais. Se você enviar o
arquivo compactado, descompacte no servidor com `mjsv gs file decompress`. Depois, inicie o servidor.
