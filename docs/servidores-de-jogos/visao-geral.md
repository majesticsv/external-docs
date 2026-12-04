---
sidebar_position: 1
title: Visão geral do servidor de jogo
description: O painel do servidor de jogo, os controles de energia, o console e os avisos que aparecem na inicialização.
---

# Visão geral do servidor de jogo

Para abrir o painel do servidor, entre no projeto, vá em **Serviços** e clique no servidor.

Logo depois da contratação, o painel mostra **Instalando servidor** enquanto o jogo é baixado e preparado. Isso
leva de alguns segundos a alguns minutos, dependendo do jogo.

## O topo do painel

- **Iniciar**, **Reiniciar** e **Parar** controlam a energia do servidor.
- O endereço **IP:porta** é o que os jogadores usam para entrar. Use **Copiar**, ao lado dele, para copiar.
- **Renomear serviço** muda o nome com que o servidor aparece no painel.

![Painel do servidor de jogo, com o endereço IP:porta, os botões de energia, as abas e o console](./img/painel-servidor.png)

## As abas

| Aba | Para que serve |
| --- | --- |
| **Configurar** | Assistente da primeira configuração. Só no Minecraft e no Project Zomboid, até o servidor ser configurado. |
| **Sistema** | Console, uso de disco e gráficos de CPU e memória. |
| **Arquivos** | Gerenciador de arquivos com editor. Veja [Arquivos e SFTP](./arquivos-e-sftp.md). |
| **Mods** ou **Plugins** | Instalador de mods, modpacks e plugins. Só no Minecraft e no Project Zomboid. Veja [Mods e plugins](./mods-e-plugins.md). |
| **SFTP** | Dados para acessar os arquivos por um programa de SFTP. Veja [Arquivos e SFTP](./arquivos-e-sftp.md#sftp). |
| **Agendamentos** | Tarefas automáticas, como reiniciar todo dia. Veja [Agendamentos](./agendamentos.md). |
| **Database** | Dados de conexão do banco de dados, quando o servidor tem um. Veja [Configurações](./configuracoes.md#banco-de-dados). |
| **Configurações** | Variáveis de inicialização, reinstalação, plano e cobrança. Veja [Configurações](./configuracoes.md). |

As abas que cada pessoa vê dependem das [permissões](../conta/equipe-e-permissoes.md#permissões) dela no
projeto.

## Primeira configuração

No **Minecraft** e no **Project Zomboid**, a aba **Configurar** abre um assistente com as primeiras escolhas do
servidor. Siga as etapas com **Continuar** e termine com **Concluir**. O painel salva a configuração e inicia o
servidor: **Servidor configurado e iniciando**.

## Console

A aba **Sistema** mostra o console do servidor ao vivo. Digite um comando na linha de baixo e tecle Enter para
enviá-lo ao servidor, como faria no console do jogo. Use as setas para cima e para baixo para repetir comandos
anteriores.

Ao lado do console ficam o uso de disco e os gráficos de CPU e memória, atualizados enquanto o servidor está
ligado.

Para usar o console, você precisa da permissão **Usar console dos servidores**.

## Avisos na inicialização

Às vezes o painel precisa de uma decisão sua para o servidor iniciar ou funcionar bem. Nesses casos, aparece um
aviso, por exemplo:

- **Aceite o EULA do Minecraft**: o servidor só inicia depois que você aceita o EULA da Mojang.
- **Atualizações disponíveis**: há versões novas de mods ou do modpack.
- **Aprovar mods Java** e **Escolher versões dos mods**: o instalador precisa da sua confirmação.
- **Memória abaixo do mínimo do modpack**: o modpack pede mais memória do que o plano tem. Veja
  [Alterar o plano](../pagamentos/alterar-plano.md).
- **Reinicie quando terminar**: a mudança só vale depois de reiniciar o servidor.

Leia o aviso e escolha a opção que faz sentido para o seu servidor.
