---
sidebar_position: 3
title: Equipe e permissões
description: Como convidar pessoas para um projeto, criar cargos e escolher o que cada um pode fazer.
---

# Equipe e permissões

Em **Equipe**, no menu do projeto, você decide quem participa do projeto e o que cada pessoa pode fazer.
A página tem três abas: **Membros**, **Convites** e **Cargos e permissões**.

## Convidar pessoas

1. Clique em **Convidar pessoa**.
2. Informe o e-mail e, se quiser, escolha um cargo. Sem cargo, a pessoa entra com o **Acesso padrão do
   projeto**.
3. Clique em **Enviar convite**.

Se o e-mail já tem conta na Majestic, a pessoa entra no projeto na hora. Se não tem, ela recebe um convite por
e-mail para criar a conta e entra no projeto assim que confirmar o e-mail.

- O convite vale por **7 dias**.
- Os convites que ainda não foram usados ficam na aba **Convites**, em **Convites pendentes**. Para cancelar
  um, use **Revogar convite**: o link enviado deixa de funcionar.
- Para evitar abuso, há um intervalo mínimo entre convites para o mesmo e-mail e um limite de convites por
  hora em cada projeto.

Para convidar, você precisa da permissão **Convidar pessoas**.

## Membros

A aba **Membros** lista quem participa do projeto. Nela você busca pessoas, troca o cargo de cada uma e usa
**Remover do projeto**.

## Cargos

Um cargo é um conjunto de permissões. Na aba **Cargos e permissões**:

- **Criar cargo** começa um cargo do zero ou a partir de um modelo: **Administrador**, **Financeiro**,
  **Suporte** ou **Somente leitura**.
- A **Hierarquia de cargos** define a ordem dos cargos. Arraste para reordenar.
- Dois cargos já vêm prontos: **Proprietário**, de quem criou o projeto, e **Todos os membros**, com as
  permissões que todo mundo do projeto recebe.

Só o proprietário pode dar a permissão **Acesso total**.

![Aba Cargos e permissões, com o formulário Criar cargo e os modelos Administrador, Financeiro, Suporte e Somente leitura](./img/cargos.png)

## Permissões

| Grupo | Permissão |
| --- | --- |
| **Membros** | Ver equipe · Convidar pessoas · Gerenciar acessos |
| **Serviços** | Listar servidores de jogos · Ver detalhes dos servidores · Controlar energia dos servidores · Usar console dos servidores · Gerenciar arquivos · Gerenciar bancos de dados · Listar VPS · Usar console das VPS · Controlar energia das VPS |
| **Faturas** | Ver e pagar faturas |
| **Suporte** | Abrir chamados · Ver e responder chamados · Excluir chamados |
| **Projeto** | Acesso total · Editar projeto · Excluir projeto · Transferir projeto |

**Gerenciar acessos** é a permissão de administrador do projeto: com ela, a pessoa mexe em cargos e membros e
vê a [Auditoria](./auditoria.md).

:::tip

Dê a cada pessoa só o que ela precisa. Um moderador do servidor de jogo, por exemplo, costuma precisar só de
**Ver detalhes dos servidores**, **Controlar energia dos servidores** e **Usar console dos servidores**.

:::
