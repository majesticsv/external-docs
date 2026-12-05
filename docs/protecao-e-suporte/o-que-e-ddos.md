---
sidebar_position: 0.5
title: O que é um ataque DDoS
description: O que é um ataque DDoS, os tipos mais comuns contra servidores de jogos, por que eles são alvo e como saber se o seu servidor está sendo atacado.
---

# O que é um ataque DDoS

Um ataque DDoS (negação de serviço distribuída) acontece quando muitas máquinas mandam tráfego ao mesmo tempo para
o mesmo endereço, até que o servidor, o link ou a rede na frente dele não deem conta. O objetivo não é invadir: é
tirar o serviço do ar para quem é legítimo. Num servidor de jogo, isso aparece como lag para todo mundo, jogadores
caindo juntos ou o servidor sumindo da lista.

## De onde vem o tráfego

O "distribuído" do nome é o que torna o ataque difícil de conter. O tráfego sai de milhares de máquinas ao mesmo
tempo: computadores, roteadores e câmeras infectados, além de serviços que alugam ataques por hora.

Em boa parte dos ataques, o endereço de origem dos pacotes é **forjado**. O pacote diz que veio de um IP que nunca o
enviou. Por isso bloquear "o IP do atacante", um por um, não resolve: não existe um IP, e os que aparecem nem
sempre são de quem atacou.

## Os tipos mais comuns

| Tipo | Como funciona | O que o servidor sente |
| --- | --- | --- |
| **Volumétrico (UDP flood)** | Uma enxurrada de pacotes enche o link de rede antes de qualquer processamento | Lag e quedas para todos os jogadores ao mesmo tempo |
| **Reflexão e amplificação** | O atacante manda pedidos pequenos a servidores abertos na internet (DNS, NTP e outros) com o seu IP forjado como remetente. As respostas, bem maiores, vêm todas para você | Um volume muitas vezes maior do que o atacante enviou |
| **SYN flood (TCP)** | Pedidos de conexão que nunca se completam ocupam a tabela de conexões do servidor | Conexões novas recusadas: painel web, API ou jogos em TCP, como o Minecraft |
| **Tráfego que imita o jogo** | Pacotes no formato do protocolo do jogo, como consultas de servidor e pedidos de entrada, para gastar o processamento do servidor | O tick cai e o servidor trava, mesmo com pouca banda |

As proteções costumam falar em **camadas 3, 4 e 7**. As camadas 3 e 4 são a rede e o transporte, onde estão os
ataques de volume e de pacotes. A camada 7 é a aplicação: tráfego que, olhando por fora, parece de um usuário de
verdade.

## Por que servidores de jogo são alvo frequente

O motivo costuma ser comum: rivalidade entre comunidades, um jogador insatisfeito ou disputa por jogadores. Mas a
parte técnica pesa mais do que o motivo.

- **UDP e sem "aperto de mão".** A maioria dos jogos usa UDP, que responde a qualquer pacote sem confirmar quem está
  do outro lado, como o TCP faz. Isso facilita forjar a origem e dificulta separar jogador de ataque.
- **Cada jogo tem o próprio protocolo.** Uma proteção genérica deixa passar tráfego que imita o jogo ou, no exagero,
  derruba jogadores de verdade.
- **O custo é por pacote.** Milhões de pacotes pequenos por segundo pesam mais para processar do que poucos pacotes
  grandes, mesmo com o mesmo volume em megabits.
- **Latência importa.** Uma proteção que atrasa cada pacote também estraga a partida. Ela precisa filtrar sem
  adicionar atraso perceptível.
- **Servidor como refletor.** Alguns jogos respondem a consultas de lista de servidores com respostas maiores do que
  a pergunta. Sem cuidado, o próprio servidor de jogo vira peça de um ataque de reflexão contra terceiros.

## Como saber se o seu servidor está sendo atacado

Os sinais mais comuns:

- Lag e travadas para **todos** os jogadores ao mesmo tempo, não para um só.
- Vários jogadores caindo juntos, ou o servidor sumindo da lista.
- Uso de rede ou de pacotes por segundo muito acima do normal, sem jogadores a mais.
- Processamento alto no servidor do jogo sem motivo aparente.

Nem todo lag é ataque. Se só um jogador sofre, o problema costuma ser a conexão dele. Se piora à medida que o
servidor enche, o mais provável é falta de recurso: memória, CPU ou mods pesados.

## O que funciona contra DDoS

- **Filtrar antes do servidor.** Se o ataque já encheu o link, o firewall dentro da máquina não ajuda: o tráfego
  chegou antes dele.
- **Conhecer o protocolo do jogo.** É o que separa o pacote de um jogador do pacote que só imita o jogo.
- **Não expor o IP de máquinas sem proteção.** Um servidor em casa ou o endereço real de uma máquina atrás de outro
  serviço, se vazar, vira alvo direto.
- **Não depender de bloquear IPs.** Com origem forjada e milhares de máquinas, a lista nunca acaba.

## Na Majestic

A proteção é software próprio e fica na nossa rede, antes dos servidores. O servidor do cliente só recebe o que
passou por ela. Ela vem ligada em todos os planos, sem custo extra, e descarta ataques com origem forjada.

Para CS2, jogos Source e GoldSrc (como CS 1.6), Rust, FiveM, SCP: Secret Laboratory e Minecraft Java e Bedrock, a
proteção reconhece o tráfego legítimo de cada jogo. Os demais jogos e serviços recebem a proteção geral.

- O que a proteção cobre e onde ver os ataques mitigados: [Proteção anti-DDoS](./protecao-ddos.md).
- Como escolher o perfil do jogo nas portas da VPS: [Firewall e proteção de jogo](../vps/firewall.md#proteção-de-jogo).
- Servidor lento durante um ataque: [Suporte](./suporte.md).
