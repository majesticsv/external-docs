---
sidebar_position: 2
title: Acessar a VPS
description: Como entrar na VPS por SSH no Linux, macOS e Windows, com o PuTTY, pelo console VNC do navegador e com chaves SSH.
---

# Acessar a VPS

Você precisa de três dados, que aparecem no topo do [painel da VPS](./visao-geral.md#o-topo-do-painel): o
**IP público**, o usuário **root** e a **Senha do sistema**.

## Por SSH

### Linux, macOS e Windows

O comando é o mesmo no terminal do Linux e do macOS e no PowerShell ou no Terminal do Windows 10 e 11:

```bash
ssh root@IP_PUBLICO
```

Na primeira conexão, o SSH mostra a impressão digital (*fingerprint*) do servidor e pergunta se você confia
nele. Confira se o IP é o da sua VPS, digite `yes` e, em seguida, a senha. A senha não aparece enquanto você
digita, é normal. Para colar a senha no terminal, use o botão direito do mouse ou **Ctrl+Shift+V**.

![Terminal mostrando a primeira conexão SSH: a pergunta de confiança respondida com yes, o pedido de senha e o prompt root@minha-vps](./img/ssh-primeira-conexao.png)

*Ilustração com dados de exemplo.*

Para sair da VPS, digite `exit` ou tecle **Ctrl+D**.

:::tip Windows sem o comando ssh

O cliente SSH vem instalado no Windows 10 (versão 1809 ou mais nova) e no Windows 11. Se o PowerShell responder
que `ssh` não é reconhecido, instale o recurso **Cliente OpenSSH** em **Configurações > Sistema > Recursos
opcionais**, ou use o [PuTTY](#putty).

:::

### PuTTY

O [PuTTY](https://www.putty.org/) é um programa com janela para Windows.

1. Abra o PuTTY. Na tela **Session**, coloque o IP público em **Host Name (or IP address)**, deixe a **Port** em
   `22` e o **Connection type** em **SSH**.
2. Para não digitar de novo, escreva um nome em **Saved Sessions** e clique em **Save**. Da próxima vez, escolha a
   sessão e clique em **Load**.
3. Clique em **Open**. Na primeira conexão, o PuTTY pergunta se você confia no servidor: clique em **Accept**.
4. Em `login as:`, digite `root` e, depois, a senha. Para colar no PuTTY, use o botão direito do mouse.

![Janela PuTTY Configuration na tela Session, com os campos Host Name, Port 22, Connection type SSH e Saved Sessions](./img/putty-sessao.png)

### Outros programas

Qualquer cliente SSH funciona com os mesmos dados (host = IP público, porta 22, usuário `root`):

| Programa | Sistema | Observação |
| --- | --- | --- |
| [MobaXterm](https://mobaxterm.mobatek.net/) | Windows | **Session > SSH**. Abre um painel de arquivos (SFTP) ao lado do terminal. |
| [Termius](https://termius.com/) | Windows, macOS, Linux, celular | Crie um **Host** com o IP, o usuário e a senha ou a chave. |
| [VS Code](https://code.visualstudio.com/) + extensão **Remote - SSH** | Windows, macOS, Linux | **Remote-SSH: Connect to Host...** e digite `root@IP_PUBLICO`. Edita os arquivos da VPS direto no editor. |

:::info

O [firewall](./firewall.md) da VPS já vem com a porta **22/TCP** liberada. Se você mudar a porta do SSH, crie
antes uma regra para a porta nova, senão vai perder o acesso. Com uma porta diferente, conecte com
`ssh -p PORTA root@IP_PUBLICO`.

:::

### Aviso de identidade do servidor

Depois de [reinstalar o sistema](./reinstalar.md), a VPS ganha uma identidade nova e o SSH recusa a conexão com o
aviso `WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!`. Se você mesmo reinstalou, apague a identidade antiga
do seu computador e conecte de novo:

```bash
ssh-keygen -R IP_PUBLICO
```

No PuTTY, basta aceitar a nova identidade quando ele perguntar. Se você **não** reinstalou a VPS e o aviso
apareceu, não conecte e [abra um ticket](../protecao-e-suporte/suporte.md).

## Console VNC

A aba **VNC** abre a tela da VPS direto no navegador. Ela funciona mesmo quando a rede da VPS está fora do ar,
por exemplo depois de um erro no firewall do sistema ou na configuração de rede.

- **Conectar** e **Desconectar** abrem e fecham a sessão.
- O botão de tela cheia amplia o console.
- Para colar um texto longo, como um comando ou uma senha, use a caixa **Digitar no VM**: o texto é digitado na
  VPS como se viesse do teclado.

Para usar o console, você precisa da permissão **Usar console das VPS**.

No console, entre com `root` e a senha de root, como num monitor ligado à máquina. Pelo
[CLI](../cli/comandos/vps.md#sistema-e-acesso), `mjsv vm vnc-token SERVICO` mostra a senha do VNC e
`mjsv vm update SERVICO --vnc-password` troca essa senha. O console em si abre pelo painel.

## Chaves SSH

Entrar com chave SSH é mais seguro do que com senha. Uma chave tem duas partes: a **privada**, que fica só no seu
computador, e a **pública** (arquivo `.pub`), que você coloca na VPS. As chaves ficam salvas no **projeto** e podem
ser aplicadas em qualquer VPS dele.

### 1. Criar a chave no seu computador

No terminal do Linux, do macOS ou no PowerShell do Windows:

```bash
ssh-keygen -t ed25519 -C "laptop"
```

- Tecle **Enter** para salvar no local padrão (`~/.ssh/id_ed25519`; no Windows,
  `C:\Users\SEU_USUARIO\.ssh\id_ed25519`).
- A **frase-senha** (*passphrase*) é opcional, mas protege a chave se alguém copiar o arquivo.
- O `-C` é só um comentário para você reconhecer a chave depois.

Em seguida, mostre a chave pública e copie a linha inteira, que começa com `ssh-ed25519`:

```bash
cat ~/.ssh/id_ed25519.pub
```

No PowerShell, o comando é `Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub`.

![Terminal mostrando o ssh-keygen criando a chave id_ed25519 e o cat exibindo a chave pública ssh-ed25519](./img/ssh-keygen.png)

*Ilustração com dados de exemplo.*

Já tem uma chave? Use a que existe. Rodar o `ssh-keygen` de novo por cima do mesmo arquivo substitui a chave
antiga, e você perde o acesso aos servidores que usavam ela.

### 2. Aplicar a chave na VPS

1. No painel da VPS, abra a aba **Sistema** e vá até **Chaves SSH**.
2. Dê um nome à chave (por exemplo, `laptop`) e cole a **chave pública**.
3. Clique em **Aplicar a esta VPS**. A VPS precisa estar **ligada**.

Nunca cole a chave **privada** (o arquivo sem `.pub`) no painel.

Pelo CLI, cadastre a chave e aplique na VPS. Veja
[Conta e organizações](../cli/comandos/conta-e-organizacoes.md) e [VPS](../cli/comandos/vps.md#sistema-e-acesso):

```bash
mjsv ssh-key add --name laptop --file ~/.ssh/id_ed25519.pub
mjsv ssh-key list                           # anote o id da chave
mjsv vm ssh-keys SERVICO --key ID_DA_CHAVE
```

:::warning

O `mjsv vm ssh-keys` **substitui** as chaves da VPS pelas que você informar. Para manter as atuais, repita `--key`
com cada uma delas.

:::

### 3. Entrar com a chave

Com a chave no local padrão, o `ssh root@IP_PUBLICO` já usa a chave sozinho e pede a frase-senha, se você
definiu uma, no lugar da senha de root. Se a chave estiver em outro arquivo, aponte para ele:

```bash
ssh -i ~/.ssh/minha_chave root@IP_PUBLICO
```

Para não digitar o IP toda vez, crie um atalho no arquivo `~/.ssh/config` do seu computador:

```text
Host minha-vps
    HostName IP_PUBLICO
    User root
    IdentityFile ~/.ssh/id_ed25519
```

Depois disso, basta `ssh minha-vps`. O atalho também vale para o `sftp`. Veja
[Transferir arquivos](./transferir-arquivos.md).

### Chave no PuTTY

O PuTTY usa chaves no formato `.ppk`. Para converter a chave criada pelo `ssh-keygen`:

1. Abra o **PuTTYgen**, que vem junto com o PuTTY, clique em **Load** e escolha o arquivo `id_ed25519` (troque o
   filtro para **All Files** para ver o arquivo).
2. Clique em **Save private key** e salve como `id_ed25519.ppk`.

Para criar uma chave direto no PuTTYgen, escolha **EdDSA** (Ed25519), clique em **Generate** e mexa o mouse. Copie
o texto da caixa **Public key for pasting into OpenSSH authorized_keys file** para o painel e salve a privada
com **Save private key**.

No PuTTY, abra **Connection > SSH > Auth > Credentials** e escolha o `.ppk` em **Private key file for
authentication**. Volte para **Session**, salve a sessão e conecte.

![PuTTY na tela Connection > SSH > Auth > Credentials, com o campo Private key file for authentication destacado](./img/putty-chave.png)

## Esqueceu a senha de root?

A **Senha do sistema**, no topo do painel, é a senha gerada pela Majestic. Se você trocou a senha de dentro da
VPS, o painel **não** mostra a senha nova. Se esqueceu a senha que definiu, entre pelo [console VNC](#console-vnc)
ou com uma [chave SSH](#chaves-ssh). Se nada disso funcionar, [reinstale o sistema](./reinstalar.md) com uma senha
nova. A reinstalação apaga os dados.
