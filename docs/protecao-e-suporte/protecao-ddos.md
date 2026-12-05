---
sidebar_position: 1
title: Proteção anti-DDoS
description: O que a proteção anti-DDoS da Majestic cobre, como ajustá-la por jogo e onde ver os ataques mitigados.
---

# Proteção anti-DDoS

Todos os serviços da Majestic têm proteção contra ataques DDoS, **sem custo extra e sem nada para ativar**. A
mitigação roda antes do tráfego chegar ao seu servidor e cobre ataques nas camadas 3, 4 e 7.

## O que é um ataque DDoS

Num ataque DDoS, milhares de máquinas mandam tráfego ao mesmo tempo para o seu IP. O objetivo é esgotar a banda,
o processamento ou as conexões do servidor até que os jogadores e usuários legítimos não consigam mais entrar.

Servidores de jogos são alvos frequentes porque usam UDP e respondem a qualquer pacote, sem um "aperto de mão"
como o do TCP. Cada jogo tem o próprio protocolo, então uma proteção genérica deixa passar tráfego que imita o
jogo ou, no exagero, derruba jogadores de verdade.

Os tipos de ataque mais comuns e os sinais de que o servidor está sendo atacado estão em
[O que é um ataque DDoS](./o-que-e-ddos.md).

## Proteção por jogo

A proteção reconhece o tráfego legítimo de cada jogo e descarta o resto. Nas VPS, você escolhe o perfil do jogo
para cada faixa de portas. Veja
[Firewall e proteção de jogo](../vps/firewall.md#proteção-de-jogo).

Os servidores de jogos contratados na Majestic já vêm protegidos, sem configuração.

## Ver os ataques mitigados

A aba **Incidentes**, no painel da VPS, lista os **Incidentes de DDoS**: ataques detectados e mitigados nos
IPs públicos IPv4 da VPS. Clique num incidente para ver o tráfego e a análise do ataque.

- A detecção cobre as portas que têm um perfil de [proteção de jogo](../vps/firewall.md#proteção-de-jogo) no
  firewall do IP.
- Os incidentes aparecem para os IPs públicos IPv4 (EIP) ligados à VPS.

## O servidor ficou lento durante um ataque?

1. Veja em [status.mjsv.io](https://status.mjsv.io) se há algum incidente geral em andamento.
2. Na VPS, confira se as portas do jogo têm o perfil certo em
   [Proteção de jogo](../vps/firewall.md#proteção-de-jogo). Uma porta sem perfil recebe só a proteção geral.
3. Se continuar, [abra um ticket](./suporte.md) com o horário aproximado, o IP e a porta afetados.

## Proteção remota

Para quem tem servidores fora da Majestic, oferecemos a **Proteção remota**: o tráfego passa pela nossa rede, é
filtrado e chega ao seu servidor por um túnel. O serviço é configurado pela nossa equipe. Depois de ativo, o
painel mostra a visão geral, os incidentes, o túnel, o firewall por IP com a proteção de jogo e a telemetria.

Quer contratar? [Fale com a gente](./suporte.md).
