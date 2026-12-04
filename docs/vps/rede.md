---
sidebar_position: 4
title: Rede
description: Rede privada (VPC), IPs públicos, IPv6 e consumo de rede da VPS.
---

# Rede

A aba **Rede** do painel da VPS reúne a rede privada, os endereços públicos, o [firewall](./firewall.md) e o
consumo de rede.

## Rede privada (VPC)

Toda VPS fica numa **VPC**, uma rede privada do projeto dentro de uma região. VPS da mesma VPC conversam entre si
pelo **IP privado**, sem passar pela internet e sem passar pelo firewall do IP público. É o caminho certo para,
por exemplo, ligar uma aplicação ao banco de dados que roda em outra VPS.

A VPC é escolhida na contratação. Se o projeto ainda não tiver uma VPC na região, ela é criada automaticamente.

### Mover para outra VPC

1. Na aba **Rede**, no cartão da VPC, clique em **Mover para outra VPC**.
2. Selecione a VPC de destino. Só aparecem VPCs da mesma região.
3. Confirme.

:::warning O IP privado mudará

A VPS recebe um IP privado da nova VPC na próxima renovação de DHCP. Para aplicar na hora, reinicie a VPS ou
rode `dhclient`. Depois, atualize as configurações que usam o IP privado antigo, como conexões com o banco de
dados ou listas de acesso.

:::

Uma VPS com IP público (EIP) ligado não pode mudar de VPC: o painel mostra o aviso **EIP conectado**, porque o
EIP pertence à VPC atual. Nesse caso, [abra um ticket](../protecao-e-suporte/suporte.md).

Para criar VPCs ou escolher a sub-rede, use o [CLI](../cli/comandos/rede-e-armazenamento.md#vpcs).

## IPs públicos (EIP)

Em **EIPs atribuídos** ficam os IPv4 públicos ligados à VPS. É por eles que a VPS é acessada de fora, e é neles
que o [firewall](./firewall.md) e a [proteção anti-DDoS](../protecao-e-suporte/protecao-ddos.md) atuam.

## IPv6

O **Endereço IPv6** da VPS é configurado automaticamente pelo sistema (SLAAC/DHCP).

:::info

O IPv6 fica **fora do firewall** do painel. Se a VPS escuta em IPv6, proteja as portas pelo firewall do próprio
sistema (`ufw`, `nftables` ou `iptables`).

:::

## Consumo de rede

**Consumo de rede** mostra o tráfego recebido (RX) e enviado (TX) pela VPS, e **IPs Ativos** lista os endereços
em uso.
