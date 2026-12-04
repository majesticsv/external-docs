---
sidebar_position: 2
title: Acessar a VPS
description: Como entrar na VPS por SSH, pelo console VNC do navegador e com chaves SSH.
---

# Acessar a VPS

## Por SSH

Com o **IP público** e a **Senha do sistema** que aparecem no topo do painel da VPS, conecte como `root`:

```bash
ssh root@IP_PUBLICO
```

O comando funciona no terminal do Linux e do macOS e no PowerShell ou no Terminal do Windows 10 e 11. Se
preferir um programa com janela, use o [PuTTY](https://www.putty.org/): em **Host Name**, coloque o IP
público, deixe a porta 22 e entre com o usuário `root`.

Na primeira conexão, o SSH pergunta se você confia na identidade do servidor. Confira se o IP é o da sua VPS,
digite `yes` e, em seguida, a senha. A senha não aparece enquanto você digita, é normal.

:::info

O [firewall](./firewall.md) da VPS já vem com a porta **22/TCP** liberada. Se você mudar a porta do SSH, crie
antes uma regra para a porta nova, senão vai perder o acesso.

:::

## Console VNC

A aba **VNC** abre a tela da VPS direto no navegador. Ela funciona mesmo quando a rede da VPS está fora do ar,
por exemplo depois de um erro no firewall do sistema ou na configuração de rede.

- **Conectar** e **Desconectar** abrem e fecham a sessão.
- O botão de tela cheia amplia o console.
- Para colar um texto longo, como um comando ou uma senha, use a caixa **Digitar no VM**: o texto é digitado na
  VPS como se viesse do teclado.

Para usar o console, você precisa da permissão **Usar console das VPS**.

## Chaves SSH

Entrar com chave SSH é mais seguro do que com senha. As chaves ficam salvas no **projeto** e podem ser aplicadas
em qualquer VPS dele.

1. No painel da VPS, abra a aba **Sistema** e vá até **Chaves SSH**.
2. Dê um nome à chave (por exemplo, `laptop`) e cole a **chave pública**, normalmente o conteúdo de
   `~/.ssh/id_ed25519.pub`.
3. Clique em **Aplicar a esta VPS**. A VPS precisa estar **ligada**.

Não tem uma chave? Crie uma no seu computador com:

```bash
ssh-keygen -t ed25519
```

Nunca cole a chave **privada** (o arquivo sem `.pub`) no painel.

## Esqueceu a senha de root?

A senha atual sempre aparece em **Senha do sistema**, no topo do painel. Se você trocou a senha de dentro da VPS
e esqueceu, entre pelo [console VNC](#console-vnc) ou com uma [chave SSH](#chaves-ssh). Se nada disso
funcionar, [reinstale o sistema](./reinstalar.md) com uma senha nova. A reinstalação apaga os dados.
