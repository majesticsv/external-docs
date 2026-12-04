---
sidebar_position: 5
title: Armazenamento
description: Como comprar, anexar, desanexar e usar volumes adicionais na VPS.
---

# Armazenamento

Precisa de mais espaço sem trocar de plano? Compre um **volume adicional**: um disco extra que você anexa à VPS.

## Comprar um volume

1. No painel da VPS, abra a aba **Armazenamento**.
2. Clique em **Comprar volume adicional** e escolha o tamanho.
3. Pague o pedido. O volume é criado e anexado a esta VPS.

O volume é cobrado todo mês, como os demais serviços. Veja [Renovação e atraso](../pagamentos/renovacao-e-atraso.md).

## Anexar e desanexar

- **Desanexar** tira o volume da VPS. Os dados do volume são mantidos.
- Volumes desanexados aparecem em **Volumes disponíveis (desanexados)**. Use **Anexar a esta VM** para ligá-lo de
  novo, nesta ou em outra VPS do projeto.

Um volume só pode ser anexado a uma VPS que esteja no mesmo servidor físico que ele, e cada VPS tem um número
limitado de discos. Se o painel recusar a operação, [abra um ticket](../protecao-e-suporte/suporte.md).

:::warning

Antes de desanexar, desmonte o volume dentro do sistema (`umount`) para não corromper os arquivos.

:::

## Usar o volume no Linux

Um volume novo chega vazio, sem sistema de arquivos. Dentro da VPS:

1. Descubra o nome do disco novo, aquele sem partições e sem ponto de montagem:

   ```bash
   lsblk
   ```

2. Crie o sistema de arquivos. **Só faça isso num volume novo**: o comando apaga o que estiver no disco.
   Troque `/dev/vdb` pelo nome que o `lsblk` mostrou:

   ```bash
   mkfs.ext4 /dev/vdb
   ```

3. Monte o volume:

   ```bash
   mkdir -p /mnt/dados
   mount /dev/vdb /mnt/dados
   ```

4. Para montar sozinho a cada boot, pegue o UUID com `blkid /dev/vdb` e adicione uma linha ao `/etc/fstab`:

   ```text
   UUID=SEU-UUID  /mnt/dados  ext4  defaults,nofail  0  2
   ```

   O `nofail` deixa a VPS ligar mesmo se o volume for desanexado.
