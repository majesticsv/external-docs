---
sidebar_position: 6
title: Reinstalar o sistema
description: Como reinstalar o sistema operacional da VPS e definir uma nova senha de root.
---

# Reinstalar o sistema

A reinstalação apaga o disco da VPS e instala um sistema operacional do zero. Use quando quiser trocar de
sistema, começar de novo ou recuperar uma VPS sem acesso.

:::danger Todos os dados do disco principal são apagados

Faça uma cópia de tudo o que importa antes de reinstalar. Os planos não incluem backup.

:::

## Passo a passo

1. No painel da VPS, abra a aba **Sistema**.
2. Em **Reinstalar Sistema Operacional**, escolha o sistema. Aparecem só as imagens disponíveis na região da VPS.
3. Em **Nova senha do sistema**, o painel já sugere uma senha aleatória: copie e guarde antes de continuar. Se
   preferir, digite a sua, com 8 a 128 caracteres e pelo menos uma letra e um número, ou gere outra com
   **Gerar nova senha aleatória**.
4. Marque **Confirmo que entendo que todos os dados serão perdidos**.
5. Confirme a reinstalação.

![Aba Sistema da VPS, com o sistema atual e a escolha do novo sistema e da nova senha](./img/reinstalar.png)

## O que acontece

1. A VPS é desligada e preparada para a reinstalação.
2. O novo sistema operacional é instalado.
3. As configurações básicas são aplicadas.
4. A VPS é reiniciada com o novo sistema.

Enquanto isso, o painel mostra **Reinstalação em andamento**. No fim, entre como `root` com a senha nova, que
também aparece em **Senha do sistema**, no topo do painel.

## Depois de reinstalar

- O IP público e as regras do [firewall](./firewall.md) continuam os mesmos.
- As [chaves SSH](./acesso.md#chaves-ssh) já aplicadas à VPS são instaladas de novo. Se alguma não funcionar,
  use **Aplicar a esta VPS** outra vez.
- Volumes adicionais não são apagados, só o disco principal. Mas o sistema novo não sabe deles: monte-os de novo.
  Veja [Armazenamento](./armazenamento.md#usar-o-volume-no-linux).
- Seu computador pode avisar que a identidade do servidor mudou na próxima conexão SSH. É esperado: remova a
  entrada antiga com `ssh-keygen -R IP_PUBLICO`.
