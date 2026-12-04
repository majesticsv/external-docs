---
sidebar_position: 3
title: Mods e plugins
description: Como instalar modpacks, mods e plugins no Minecraft e mods do Steam Workshop no Project Zomboid.
---

# Mods e plugins

A aba **Mods** instala conteúdo no servidor sem você precisar baixar e enviar arquivos. Ela aparece no
**Minecraft** e no **Project Zomboid**. Em servidores Minecraft com Paper, a aba se chama **Plugins**.

Nos outros jogos, instale mods e plugins pelo [gerenciador de arquivos ou por SFTP](./arquivos-e-sftp.md),
seguindo as instruções do próprio mod.

:::tip

Antes de trocar de modpack ou instalar muitos mods, salve uma cópia do mundo. Veja
[Arquivos e SFTP](./arquivos-e-sftp.md).

:::

## Minecraft

O catálogo busca conteúdo no **Modrinth**, no **CurseForge** e no **Feed the Beast**. Filtre por provedor e por
categoria, ou busque pelo nome.

### Modpacks

1. Na aba **Mods**, procure o modpack.
2. Abra o modpack e clique em **Usar este modpack**.
3. Reinicie o servidor quando o painel pedir (**Reinicialização necessária**).

O modpack em uso aparece em **Gerenciamento de Modpack**. Quando sair uma versão nova, o painel avisa com
**Atualizações disponíveis**.

Se o modpack pedir mais memória do que o plano tem, o painel mostra **Memória abaixo do mínimo do modpack**.
Nesse caso, escolha outro modpack ou [aumente o plano](../pagamentos/alterar-plano.md).

### Mods e plugins avulsos

Procure o mod ou o plugin e clique em **Instalar**. O catálogo mostra o que é compatível com a versão e o
modloader do servidor. Se aparecer **Sem modloader definido**, escolha primeiro um modpack ou configure o
modloader nas [variáveis de inicialização](./configuracoes.md#variáveis-de-inicialização).

## Project Zomboid

No Project Zomboid, a aba **Mods** instala itens do **Steam Workshop**.

- Busque o item no Workshop e adicione. Itens que outros dependem aparecem marcados como **Dependência**.
- Você também pode instalar uma **coleção** inteira do Workshop.
- Em **Mods instalados**, use o interruptor do cartão para desativar um item sem removê-lo.

As mudanças **valem na próxima inicialização**: reinicie o servidor para aplicá-las. Se algum item não carregou,
o painel mostra **Avisos do último início** e a lista de **Itens ignorados**.
