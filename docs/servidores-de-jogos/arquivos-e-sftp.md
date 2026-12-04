---
sidebar_position: 2
title: Arquivos e SFTP
description: Como editar, enviar e baixar arquivos do servidor pelo navegador ou por SFTP.
---

# Arquivos e SFTP

Você tem duas formas de mexer nos arquivos do servidor: o gerenciador de arquivos do painel, no navegador, e o
SFTP, com um programa no seu computador. Para as duas, você precisa da permissão **Gerenciar arquivos**.

## Gerenciador de arquivos

A aba **Arquivos** mostra as pastas do servidor e abre os arquivos de texto num editor de código.

| Ação | Como |
| --- | --- |
| Criar | **Novo arquivo** ou **Nova pasta**. |
| Enviar | **Enviar arquivos/pasta**. |
| Editar | Clique no arquivo para abrir no editor. Salve com **Ctrl+S** (**⌘+S** no Mac). |
| Encontrar | **Ctrl+P** (**⌘+P** no Mac) abre a busca de arquivos pelo nome. |
| Organizar | **Renomear**, **Mover**, **Excluir** e **Copiar caminho**. |
| Baixar | **Baixar**. |
| Compactar | **Arquivar** gera um arquivo compactado com os itens selecionados. |

![Aba Arquivos, com o explorador de pastas à esquerda e o editor à direita](./img/arquivos.png)

:::tip Faça suas cópias

Os planos não incluem backup. De tempos em tempos, use **Arquivar** no mundo ou nas configurações e **Baixar**
o arquivo compactado, ou copie tudo por SFTP.

:::

## SFTP

Para enviar muitos arquivos, ou arquivos grandes, o SFTP é mais prático do que o navegador.

1. No painel do servidor, abra a aba **SFTP**. Em **Detalhes de conexão** estão o **Usuário** e o **Host**. Clique
   em **Mostrar** para ver cada um, ou no botão ao lado para copiar.

   ![Aba SFTP com os campos Usuário e Host em Detalhes de conexão](./img/sftp.png)

2. Num programa de SFTP, como o [FileZilla](https://filezilla-project.org/) ou o
   [WinSCP](https://winscp.net/), crie uma conexão com:
   - **Protocolo:** SFTP;
   - **Host** e **porta:** o **Host** vem no formato `sftp://endereço:porta`. Use o endereço no campo de host
     e o número depois dos dois-pontos no campo de porta;
   - **Usuário:** o que aparece em **Usuário**, copiado exatamente como está, com o ponto e o código no final;
   - **Senha:** a mesma senha que você usa para entrar no painel.

Pelo terminal (Linux, macOS ou PowerShell no Windows), o comando é:

```bash
sftp -P PORTA USUARIO@ENDERECO
```

Dentro do `sftp`, `put arquivo` envia, `get arquivo` baixa, `ls` lista e `exit` sai.

:::info

O usuário de SFTP é diferente em cada servidor, por causa do código no final. Se você tem mais de um servidor,
use o usuário da aba **SFTP** de cada um.

:::
