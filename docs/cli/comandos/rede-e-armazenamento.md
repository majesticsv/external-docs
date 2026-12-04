---
title: Rede e armazenamento
sidebar_position: 3
description: Comandos mjsv para IPs elásticos, redes privadas (VPCs), volumes extras e serviços de proteção anti-DDoS.
---

# Rede e armazenamento

IPs elásticos, redes privadas, volumes extras e serviços de proteção anti-DDoS.

Quando um comando pede uma VPS, ele quer o **id do serviço** (a coluna `SERVICE` de
`mjsv vm list`), como em todos os comandos de [VPS](./vps.md).

## IPs elásticos (EIPs)

| Comando | O que faz |
| --- | --- |
| `mjsv eip list SERVICO` | Lista os IPs elásticos da VPS: endereços IPv4 (com o IP privado associado) e prefixos IPv6. |

As regras de firewall desses IPs ficam em [`mjsv vm firewall`](./vps.md#firewall).

## VPCs {#vpcs}

Redes privadas da organização.

| Comando | O que faz |
| --- | --- |
| `mjsv vpc list` | Lista as VPCs: id, nome, região, sub-rede, quantidade de VPS e de EIPs. |
| `mjsv vpc regions` | Regiões onde você pode criar VPCs. |
| `mjsv vpc create --region REGIAO --name NOME` | Cria uma VPC. A API aceita no máximo 2 por região. |
| `mjsv vpc delete VPC` | Apaga uma VPC vazia (sem VPS nem EIPs). Pede confirmação. |

Opções extras do `vpc create`:

| Opção | O que faz |
| --- | --- |
| `--subnet CIDR` | Sub-rede IPv4. Padrão: `172.16.0.0/24`. |
| `--auto-ipv6 true` | Delega um prefixo IPv6 automaticamente. |
| `--dhcp true` | Liga o DHCP IPv4 da rede. |
| `--dhcp-start IP` e `--dhcp-end IP` | Faixa de endereços do DHCP. |

Para mover uma VPS entre VPCs, use [`mjsv vm vpcs` e `mjsv vm move`](./vps.md#rede-privada).

## Volumes

Armazenamento extra que você anexa às suas VPS.

| Comando | O que faz |
| --- | --- |
| `mjsv volume list` | Lista os volumes da organização. |
| `mjsv volume available --vm SERVICO` | Volumes desanexados que podem ser ligados a essa VPS. |
| `mjsv volume products --vm SERVICO` | Planos de volume disponíveis para essa VPS, com preço. |
| `mjsv volume attach VOLUME --vm SERVICO` | Anexa um volume à VPS. |
| `mjsv volume detach VOLUME` | Desanexa um volume. Desmonte o volume no sistema da VPS antes. Pede confirmação. |

## Proteção anti-DDoS

Os comandos `mjsv protection` usam o **id do serviço de proteção**.

| Comando | O que faz |
| --- | --- |
| `mjsv protection show SERVICO` | Mostra o serviço de proteção e os endereços protegidos. |
| `mjsv protection telemetry SERVICO --from INICIO --to FIM` | Telemetria de tráfego. Tempos em segundos Unix; a janela máxima é de 90 dias. `--ip` filtra um endereço. |
| `mjsv protection incidents SERVICO` | Incidentes de ataque. Aceita os mesmos filtros de `vm incidents` (`--status`, `--ip`, `--from`, `--to`, `--limit`, `--cursor`). |
| `mjsv protection incident SERVICO INCIDENTE` | Detalhe de um incidente. |
| `mjsv protection firewall SERVICO ENDERECO` | Faixas de gameguard de um endereço protegido. O id do endereço aparece em `protection show`. |
| `mjsv protection gameguard set SERVICO ENDERECO --ports P --profile PERFIL` | Cria ou substitui uma faixa de gameguard. |
| `mjsv protection gameguard rm SERVICO ENDERECO FAIXA` | Remove uma faixa. Pede confirmação. |

Os perfis de gameguard são os mesmos da [VPS](./vps.md#gameguard).

## Exemplos

Ver os IPs de uma VPS:

```bash
mjsv eip list s4Lm8
```

Criar uma VPC com DHCP:

```bash
mjsv vpc regions
mjsv vpc create --region Gr1uM --name backend --subnet 10.10.0.0/24 --dhcp true
```

Anexar um volume que está livre:

```bash
mjsv volume available --vm s4Lm8
mjsv volume attach Lc4eJ --vm s4Lm8
```

Telemetria das últimas 24 horas de um serviço de proteção:

```bash
mjsv protection telemetry Rt5yB --from "$(( $(date +%s) - 86400 ))" --to "$(date +%s)"
```

Proteger um servidor de Minecraft Java num endereço protegido:

```bash
mjsv protection show Rt5yB
mjsv protection gameguard set Rt5yB Ad3pL --ports 25565 --profile MINECRAFT_JAVA
```
