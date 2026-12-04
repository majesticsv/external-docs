---
title: VPS
sidebar_position: 2
description: Comandos mjsv vm para listar, ligar, reiniciar, reinstalar e configurar o firewall das suas VPS.
---

# VPS

Os comandos `mjsv vm` gerenciam as suas VPS: energia, métricas, reinstalação, senhas, chaves SSH,
rede privada e firewall.

:::warning Use o id do serviço, não o id da VM
Todos os comandos `mjsv vm` recebem o **id do serviço**: a coluna `SERVICE` de `mjsv vm list`. Se você
passar o id da VM, a API responde **403 (acesso negado)**, não 404.

```bash
mjsv vm list           # a primeira coluna, SERVICE, é o id que os outros comandos usam
mjsv vm show s4Lm8     # certo: id do serviço
```
:::

## Consulta

| Comando | O que faz |
| --- | --- |
| `mjsv vm list` | Lista as VPS da organização: `SERVICE`, nome, estado, vCPU, memória e sistema. |
| `mjsv vm show SERVICO` | Detalhes de uma VPS. |
| `mjsv vm power SERVICO` | Estado de energia atual. |
| `mjsv vm metrics SERVICO` | Métricas de CPU, memória, disco e rede. |
| `mjsv vm console SERVICO` | Estado do console VNC. O acesso ao console em si é pelo painel. |
| `mjsv vm resolve SERVICO` | Mostra o id da VM correspondente ao id do serviço. |
| `mjsv vm incidents SERVICO` | Incidentes de ataque contra os IPs da VPS. |
| `mjsv vm incident SERVICO INCIDENTE` | Detalhe de um incidente. |

O `vm incidents` aceita `--status active|ended`, `--ip IP`, `--from` e `--to` (em segundos Unix;
sem eles, a API usa os últimos 30 dias), `--limit N` (1 a 25) e `--cursor` para a próxima página.

## Energia

| Comando | O que faz |
| --- | --- |
| `mjsv vm start SERVICO` | Liga a VPS. |
| `mjsv vm stop SERVICO` | Desliga pelo sistema operacional (ACPI). |
| `mjsv vm reboot SERVICO` | Reinicia. |
| `mjsv vm kill SERVICO` | Corta a energia sem avisar o sistema. Pede confirmação. |

## Sistema e acesso {#sistema-e-acesso}

| Comando | O que faz |
| --- | --- |
| `mjsv vm images SERVICO` | Imagens que a VPS pode usar no `rebuild`. A coluna `id` vai em `--image`. |
| `mjsv vm cloud-images` | Catálogo de imagens de nuvem da organização. |
| `mjsv vm rebuild SERVICO --image IMAGEM` | Reinstala o sistema a partir de uma imagem e **apaga o disco**. Pede confirmação. |
| `mjsv vm reset-password SERVICO` | Troca a senha de root e mostra a nova uma única vez. Pede confirmação. |
| `mjsv vm root-password SERVICO` | Mostra a senha de root atual. Cada consulta fica no registro de auditoria. |
| `mjsv vm vnc-token SERVICO` | Gera um token de console VNC de curta duração e mostra a senha do VNC. |
| `mjsv vm update SERVICO --vnc-password` | Troca a senha do VNC (o `mjsv` pergunta a nova). |
| `mjsv vm ssh-keys SERVICO --key ID` | Define as chaves SSH da VPS, **substituindo** as atuais. Repita `--key` para várias; `--clear` remove todas. Pede confirmação. |
| `mjsv vm sync-dhcp-ip SERVICO` | Ressincroniza o IP privado da VPS com o DHCP. `--ip IP` define um IP manualmente. |

No `rebuild` e no `reset-password`, o `mjsv` gera uma senha aleatória. Com `--password`, ele pergunta
a senha que você quer usar. Depois de um `rebuild`, recupere a senha gerada com `mjsv vm root-password`.

Para mudar vCPU, memória ou disco, troque de plano por um pedido: veja
[Pedidos e pagamentos](./pedidos-e-pagamentos.md#trocar-de-plano).

## Rede privada

| Comando | O que faz |
| --- | --- |
| `mjsv vm vpcs SERVICO` | VPCs para onde a VPS pode ser movida. A coluna `id` vai em `--vpc`. |
| `mjsv vm move SERVICO --vpc VPC` | Move a VPS para outra VPC. Pede confirmação. |

Para criar e apagar VPCs, veja [Rede e armazenamento](./rede-e-armazenamento.md#vpcs).

## Firewall

O firewall vale para os IPs elásticos (EIPs) da VPS. A posição de cada regra na lista é definida
por `--position`.

| Comando | O que faz |
| --- | --- |
| `mjsv vm firewall list SERVICO` | Lista as regras e as faixas de gameguard. |
| `mjsv vm firewall add SERVICO` | Cria uma regra (opções abaixo). |
| `mjsv vm firewall rule-update SERVICO REGRA` | Altera só os campos informados de uma regra. Pede confirmação. |
| `mjsv vm firewall delete SERVICO REGRA` | Remove uma regra. Pede confirmação. |
| `mjsv vm firewall gameguard-set SERVICO --ports P --profile PERFIL` | Cria ou substitui uma faixa de gameguard. |
| `mjsv vm firewall gameguard-rm SERVICO FAIXA` | Remove uma faixa de gameguard. Pede confirmação. |

Opções do `firewall add`:

| Opção | Valor |
| --- | --- |
| `--action` | `allow` ou `drop` (obrigatória). |
| `--protocol` | `tcp` ou `udp` (obrigatória). |
| `--ports` | Uma porta (`443`) ou uma faixa (`27015-27020`) (obrigatória). |
| `--source` | CIDR de origem, como `203.0.113.0/24`. Sem ela, vale para qualquer origem. Não use `0.0.0.0/0`: a API recusa. |
| `--description` | Texto livre. |
| `--position` | Posição na lista, começando em 1. Sem ela, a regra vai para o fim. |

O `rule-update` aceita as mesmas opções e mais `--enabled true|false`, para desligar uma regra sem
apagá-la. Para voltar a "qualquer origem", use `--source any`.

### Gameguard

O gameguard aplica uma mitigação específica para o jogo numa faixa de portas. Perfis aceitos em
`--profile`:

`UDP_GENERIC`, `TCP_GENERIC`, `BOTH_GENERIC`, `SRCDS`, `SRCDS_L4D2`, `HLDS`, `CS2`, `RUST`, `SCPSL`,
`FIVEM`, `MINECRAFT_JAVA`, `MINECRAFT_BEDROCK`, `MINECRAFT_JAVA_BEDROCK`.

## Exemplos

Reiniciar uma VPS:

```bash
mjsv vm list
mjsv vm reboot s4Lm8
```

Reinstalar com outra imagem:

```bash
mjsv vm images s4Lm8
mjsv vm rebuild s4Lm8 --image Im2oZ
mjsv vm root-password s4Lm8
```

Liberar as portas de um servidor de CS2 com gameguard e fechar a porta do MySQL:

```bash
mjsv vm firewall add s4Lm8 --action allow --protocol udp --ports 27015-27020 --description "CS2"
mjsv vm firewall gameguard-set s4Lm8 --ports 27015-27020 --profile CS2
mjsv vm firewall add s4Lm8 --action drop --protocol tcp --ports 3306 --description "MySQL fechado"
mjsv vm firewall list s4Lm8
```

Desligar uma regra sem apagá-la (o id vem de `firewall list`):

```bash
mjsv vm firewall rule-update s4Lm8 Fw6tC --enabled false
```

Trocar as chaves SSH da VPS pelas chaves da organização:

```bash
mjsv ssh-key list
mjsv vm ssh-keys s4Lm8 --key Ks7hD --key Ks9jF
```
