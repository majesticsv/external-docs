---
sidebar_position: 3
title: Transferir arquivos
description: Como enviar e baixar arquivos da VPS com sftp, FileZilla e WinSCP.
---

# Transferir arquivos

A VPS recebe arquivos pelo mesmo acesso do [SSH](./acesso.md#por-ssh): o **IP público**, a porta **22**, o
usuário `root` e a senha de root (a **Senha do sistema** do painel, se você não a trocou) ou uma
[chave SSH](./acesso.md#chaves-ssh). Não é preciso instalar nada na VPS.

| Ferramenta | Melhor para |
| --- | --- |
| [`sftp`](#sftp) | Navegar pelas pastas da VPS no terminal e transferir vários arquivos. |
| [FileZilla e WinSCP](#filezilla-e-winscp) | Arrastar e soltar arquivos numa janela. |

Os exemplos usam `IP_PUBLICO`. Troque pelo IP da sua VPS, ou pelo atalho que você criou no
[`~/.ssh/config`](./acesso.md#3-entrar-com-a-chave).

## sftp

O `sftp` abre uma sessão interativa, parecida com um gerenciador de arquivos no terminal:

```bash
sftp root@IP_PUBLICO
```

| Comando | O que faz |
| --- | --- |
| `ls` / `cd PASTA` | Lista e entra em pastas da VPS. |
| `lls` / `lcd PASTA` | O mesmo, no seu computador. |
| `put arquivo` | Envia um arquivo. `put -r pasta` envia uma pasta. |
| `get arquivo` | Baixa um arquivo. `get -r pasta` baixa uma pasta. |
| `rm arquivo` / `mkdir PASTA` | Apaga um arquivo e cria uma pasta na VPS. |
| `exit` | Sai. |

Com uma porta de SSH diferente, use `-P` maiúsculo: `sftp -P 2222 root@IP_PUBLICO`. Com uma chave fora do local
padrão, use `-i ~/.ssh/minha_chave`.

## FileZilla e WinSCP

O [FileZilla](https://filezilla-project.org/) (Windows, macOS e Linux) e o [WinSCP](https://winscp.net/)
(Windows) mostram o seu computador de um lado e a VPS do outro. Basta arrastar os arquivos.

1. No FileZilla, abra **Arquivo > Gerenciador de Sites > Novo site**. No WinSCP, a janela de login já abre pronta
   para um site novo.
2. Preencha:
   - **Protocolo:** SFTP (não use FTP: a VPS não vem com servidor FTP);
   - **Host:** o IP público. **Porta:** `22`;
   - **Usuário:** `root`. **Senha:** a senha de root.
3. Clique em **Conectar** (FileZilla) ou **Login** (WinSCP) e aceite a identidade do servidor na primeira vez.

![Correspondência entre os dados do topo do painel da VPS e os campos do Gerenciador de Sites do FileZilla](./img/filezilla-vps.png)

*Ilustração com dados de exemplo.*

Para entrar com chave SSH:

- **FileZilla:** em **Tipo de logon**, escolha **Arquivo de chave** e aponte para a chave privada. O FileZilla
  aceita o arquivo do `ssh-keygen` e oferece converter para `.ppk`.
- **WinSCP:** clique em **Avançado > SSH > Autenticação** e escolha o `.ppk` em **Arquivo de chave privada**. Veja
  como gerar o `.ppk` em [Chave no PuTTY](./acesso.md#chave-no-putty).

O [MobaXterm](https://mobaxterm.mobatek.net/) também abre um painel de arquivos ao lado de cada sessão SSH, e
a extensão **Remote - SSH** do VS Code permite arrastar arquivos para o explorador.

## Problemas comuns

| Sintoma | O que fazer |
| --- | --- |
| `Connection timed out` | Confira o IP e se a VPS está ligada. Verifique se a porta do SSH está liberada no [firewall](./firewall.md). |
| `Permission denied` | Confira o usuário (`root`) e a senha, ou se a [chave SSH](./acesso.md#chaves-ssh) foi aplicada nesta VPS. |
| `REMOTE HOST IDENTIFICATION HAS CHANGED` | Normal depois de reinstalar. Veja [Aviso de identidade do servidor](./acesso.md#aviso-de-identidade-do-servidor). |
| `No space left on device` | O disco encheu. Libere espaço ou [adicione um volume](./armazenamento.md). |
