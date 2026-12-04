---
sidebar_position: 3
title: Firewall e proteção de jogo
description: Como liberar portas no firewall da VPS e ativar a proteção específica por jogo.
---

# Firewall e proteção de jogo

O firewall da VPS fica na aba **Rede** do painel. Ele filtra o tráfego **antes** de chegar à VPS e tem duas
partes: as **Regras de tráfego**, que decidem o que entra, e a **Proteção de jogo**, que aplica uma filtragem
específica para o jogo que roda em cada porta.

## Como o firewall funciona

:::warning Só entra o que estiver liberado

O firewall da VPS bloqueia por padrão. **Somente o tráfego permitido pelas regras entra. O restante de TCP e
UDP é bloqueado.** Toda VPS começa com uma única regra, que libera a porta **22/TCP** (SSH) de qualquer origem.

Subiu um site, um servidor de jogo ou uma API na VPS? Crie uma regra liberando a porta, senão ninguém de fora
consegue acessar.

:::

- As regras são avaliadas em ordem, de cima para baixo. **A primeira regra que corresponder decide o destino do
  tráfego.**
- O firewall vale para o **IPv4 público** da VPS. O endereço IPv6 aparece como **Fora do firewall**: para
  filtrar o IPv6, use o firewall do próprio sistema (`ufw`, `nftables` ou `iptables`).
- Existe um limite de regras por VPS. O contador ao lado do título (por exemplo, `3/20 regras`) mostra quantas
  você já usou e quantas pode criar.

## Adicionar uma regra

1. Na aba **Rede**, em **Regras de tráfego**, clique para adicionar uma regra.
2. Preencha:
   - **Ação**: **Permitir** ou **Bloquear**.
   - **Protocolo**: **TCP** ou **UDP**. Para liberar os dois, crie uma regra para cada.
   - **Porta inicial** e **Porta final**: de 1 a 65535. Para uma porta só, repita o número nos dois campos.
   - **Origem (opcional)**: um IPv4 com prefixo, como `203.0.113.10/32` para um único endereço. Deixe em
     branco para aceitar **qualquer origem**. Não use `0.0.0.0/0` para isso.
   - **Descrição (opcional)**: até 128 caracteres, para você lembrar para que serve a regra.
3. Clique em **Salvar regra**.

Depois de salvar, o painel mostra se as alterações já estão em vigor ou ainda estão sendo aplicadas. Se uma
alteração falhar, as regras anteriores continuam valendo.

Você também pode **desativar** uma regra sem apagá-la e **mudar a ordem** das regras.

### Exemplos

| Para liberar | Regra |
| --- | --- |
| Um site (HTTP e HTTPS) | Permitir · TCP · 80 a 80, e outra para 443 a 443 |
| Um servidor de Counter-Strike 2 na porta 27015 | Permitir · UDP · 27015 a 27015 (e TCP · 27015, se usar RCON) |
| SSH só do seu IP | Permitir · TCP · 22 a 22 · Origem `SEU_IP/32`, e remova a regra de SSH de qualquer origem |

:::danger Cuidado com a porta do SSH

Se você apagar ou restringir a regra da porta 22 e ficar sem acesso, entre pelo
[console VNC](./acesso.md#console-vnc) ou corrija a regra pelo painel.

:::

## Proteção de jogo

A **Proteção de jogo** aplica uma filtragem feita para o protocolo de cada jogo nas portas que você indicar. Ela
reconhece o tráfego legítimo do jogo e barra o que não se parece com ele. Ative sempre que hospedar um servidor
de jogo na VPS.

1. Na aba **Rede**, em **Proteção de jogo**, clique em **Adicionar regra de jogo**.
2. Informe as portas usadas pelo jogo. Para uma única porta, repita o número nos dois campos.
3. Escolha o perfil e clique em **Salvar proteção**.

| Perfil | Use para |
| --- | --- |
| **Counter-Strike 2** | CS2 |
| **Source (SRCDS)** | Jogos na engine Source, como CS:GO, Garry's Mod e TF2 |
| **Left 4 Dead 2** | L4D2 |
| **Half-Life (HLDS)** | Jogos GoldSrc, como CS 1.6 |
| **SCP: Secret Laboratory** | SCP:SL |
| **Rust** | Rust |
| **FiveM** | FiveM (GTA V) |
| **Minecraft Java**, **Minecraft Bedrock** ou **Minecraft Java e Bedrock** | Minecraft |
| **UDP — uso geral**, **TCP — uso geral** ou **TCP e UDP — uso geral** | Outros jogos e aplicações |

- Cada IP aceita até **20 faixas de portas** com proteção de jogo (o contador mostra, por exemplo, `2/20
  faixas`), e as faixas não podem se sobrepor.
- Para trocar o perfil de uma faixa, edite a faixa: as portas são mantidas.
- Uma faixa marcada como **Ajuste personalizado** recebeu uma configuração feita pela nossa equipe.

:::tip

A Proteção de jogo não substitui as Regras de tráfego: libere a porta numa regra **e** aplique o perfil do jogo
nela.

:::

Os ataques detectados nas portas com Proteção de jogo aparecem na aba **Incidentes**. Veja
[Proteção anti-DDoS](../protecao-e-suporte/protecao-ddos.md).
