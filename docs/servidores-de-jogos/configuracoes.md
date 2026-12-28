---
sidebar_position: 5
title: Configurações
description: Variáveis de inicialização, banco de dados e reinstalação do servidor de jogo.
---

# Configurações

A aba **Configurações** do servidor de jogo tem três partes: **Servidor**, com as variáveis de inicialização;
**Plano e cobrança**; e a **Zona de perigo**, com a reinstalação e o cancelamento. Cobrança e cancelamento estão
em [Pagamentos](/pagamentos).

## Variáveis de inicialização

As variáveis definem como o servidor sobe: versão do jogo, mapa, número de jogadores, senha, modo de jogo e o
que mais o jogo oferecer. Cada jogo tem as próprias variáveis.

- Use **Buscar variáveis** para achar uma variável pelo nome.
- As alterações são **salvas sozinhas** logo depois que você para de digitar. Se um valor não for aceito, o
  campo mostra o motivo, por exemplo "O máximo é 20.".
- Variáveis marcadas como **(obrigatório)** não podem ficar vazias. As que aparecem como **Somente leitura** não
  podem ser alteradas pelo painel.
- No Project Zomboid, as variáveis ficam agrupadas por assunto, como Acesso, Mundo, PvP e Jogadores.

![Seção Servidor da aba Configurações, com a busca e as variáveis de inicialização](./img/variaveis.png)

A maioria das mudanças só vale depois de **reiniciar** o servidor.

No fim da seção fica o **Comando de inicialização**, a linha de comando usada para iniciar o servidor com essas
variáveis. Ele é só para consulta.

## Banco de dados

Se o servidor tem um banco de dados, a aba **Database** mostra os dados de conexão: **Host**, **Porta**,
**Usuário** e **Senha**. Use esses dados na configuração do plugin ou do mod que precisa do banco.

Não é possível criar bancos de dados pelo painel. Em caso de dúvida, [abra um ticket](../protecao-e-suporte/suporte.md).

Como usar o banco num plugin, abrir no seu computador e fazer uma cópia está em [Banco de dados](./banco-de-dados.md).

## Reinstalar o servidor

Na **Zona de perigo**, **Reinstalar servidor** roda de novo a instalação do jogo com as configurações atuais. Use quando arquivos do
jogo estiverem corrompidos ou quando o suporte pedir.

:::danger

A reinstalação não pode ser desfeita, e **arquivos no diretório raiz podem ser apagados**. Baixe uma cópia do
mundo, das configurações e do banco de dados antes. Veja [Cópias de segurança](./arquivos-e-sftp.md#cópias-de-segurança).

:::
