---
sidebar_position: 1
title: Visão geral da VPS
description: O painel da VPS, a senha de root, o IP público, os controles de energia e as métricas.
---

# Visão geral da VPS

Para abrir o painel da VPS, entre no projeto, vá em **Serviços** e clique na VPS.

## O topo do painel

No topo ficam as informações de que você precisa para acessar a máquina:

- **Sistema operacional** instalado.
- Usuário **root**.
- **Senha do sistema**: use **Revelar** para ver e **Copiar** para copiar.
- **IP público**: o endereço para acessar a VPS de fora.

Com esses dados, você [entra por SSH](./acesso.md) e [transfere arquivos](./transferir-arquivos.md) para a VPS.

Os botões **Ligar**, **Desligar** e **Reiniciar** controlam a energia da VPS. Para usá-los, você precisa da
permissão **Controlar energia das VPS**.

![Painel da VPS, com o sistema operacional, o usuário root, a senha do sistema, o IP público e as abas](./img/painel-vps.png)

## As abas

| Aba | Para que serve |
| --- | --- |
| **VNC** | A tela da VPS no navegador. Veja [Acessar a VPS](./acesso.md#console-vnc). |
| **Métricas** | Uso de CPU, memória, rede e disco. |
| **Rede** | Rede privada (VPC), IPs, IPv6, firewall e proteção de jogo. Veja [Rede](./rede.md) e [Firewall](./firewall.md). |
| **Incidentes** | Ataques DDoS detectados e mitigados nos IPs da VPS. Veja [Proteção anti-DDoS](../protecao-e-suporte/protecao-ddos.md). |
| **Armazenamento** | Volumes adicionais. Veja [Armazenamento](./armazenamento.md). |
| **Sistema** | Reinstalação do sistema operacional e chaves SSH. Veja [Reinstalar o sistema](./reinstalar.md) e [Acessar a VPS](./acesso.md#chaves-ssh). |
| **Detalhes do VPS** | Nome do VPS e especificações do plano. |
| **Configurações** | Plano, cobrança e cancelamento. Veja [Pagamentos](/pagamentos). |

## Métricas

A aba **Métricas** mostra gráficos de CPU, memória, rede e disco. A VPS precisa estar ligada para que os
gráficos apareçam.

## Renomear a VPS

Na aba **Detalhes do VPS**, altere o **Nome do VPS**. O nome serve só para você identificar a máquina no painel.
