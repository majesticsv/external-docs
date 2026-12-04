---
title: Autenticação
sidebar_position: 3
description: Login com usuário e senha, chaves de API para scripts e CI, a variável MJSV_TOKEN e logout.
---

# Autenticação

O `mjsv` aceita duas formas de credencial:

- **sessão de login**, criada com `mjsv login` (usuário ou e-mail e senha). É o jeito mais simples
  para usar no seu computador;
- **chave de API**, criada com `mjsv token create`. É a forma indicada para scripts, CI, servidores
  e agentes de IA.

## Login com usuário e senha

```bash
mjsv login
```

O `mjsv` pergunta o usuário (ou e-mail) e a senha. A senha não aparece enquanto você digita e nunca
é aceita como argumento, para não ficar no histórico do shell. Se preferir, informe o usuário direto:

```bash
mjsv login -u ana@example.com
```

Depois do login:

- a credencial fica guardada no arquivo `credentials.toml` da pasta de configuração, legível só pelo
  seu usuário (veja [Configuração](./configuracao.md#arquivos));
- se a sua conta tem uma única organização e você ainda não escolheu nenhuma, ela vira a organização
  corrente automaticamente. Se tiver mais de uma, escolha com `mjsv org use` (veja
  [Organização padrão](./configuracao.md#organizacao-padrao)).

Fazer login pelo `mjsv` não derruba a sua sessão no navegador, e vice-versa. Mas um novo
`mjsv login` substitui a sessão anterior do CLI: se você usa o `mjsv` em mais de uma máquina, use uma
[chave de API](#chaves-de-api) em cada uma.

O `mjsv login` precisa de um terminal interativo. Em script ou CI ele falha em vez de ficar esperando
uma resposta; nesses casos, use a variável [`MJSV_TOKEN`](#mjsv-token).

## Quem está autenticado

```bash
mjsv whoami
```

Mostra usuário, nome, e-mail, id, a organização corrente e o endereço da API. Com `--full`, mostra o
perfil completo: saldo, e-mail verificado e dados de cobrança (o mesmo que `mjsv profile show`).

## Chaves de API

Chaves de API são criadas pelo próprio `mjsv`. Para criar uma, você precisa estar autenticado (com
`mjsv login`, por exemplo):

```bash
mjsv token create deploy-github
```

O segredo aparece **uma única vez**, nessa resposta. Copie e guarde num lugar seguro, como o
gerenciador de segredos do seu CI. Depois disso, `mjsv token list` mostra só o id, o nome e a data
de criação.

| Comando | O que faz |
| --- | --- |
| `mjsv token create NOME` | Cria uma chave e imprime o segredo uma única vez. |
| `mjsv token list` | Lista as chaves (id, nome, data de criação), sem o segredo. |
| `mjsv token revoke ID` | Revoga uma chave. Quem estiver usando perde o acesso na hora. Pede confirmação. |

A chave age em nome da sua conta. Crie uma chave para cada uso (uma por pipeline, uma por máquina,
uma por agente), com um nome que diga onde ela está, e revogue as que não usa mais.

### Usando uma chave

Há dois jeitos:

**Pela variável de ambiente**, sem gravar nada em disco. É o jeito indicado para CI:

```bash
export MJSV_TOKEN="cole-o-segredo-aqui"
mjsv whoami
```

**Gravando no arquivo de credenciais**, com `mjsv login --token`. O `mjsv` pergunta a chave (sem
mostrar o que você digita), confere com a API se ela é válida e só então grava:

```bash
mjsv login --token
```

Se `MJSV_TOKEN` estiver definida, o `mjsv login --token` usa o valor dela em vez de perguntar.

### A variável MJSV_TOKEN {#mjsv-token}

Quando `MJSV_TOKEN` está definida (e não vazia), ela **vence** o arquivo `credentials.toml`. Isso vale
para todos os comandos.

:::tip
Se você fez `mjsv login` e mesmo assim recebe "sessão expirada ou token revogado", confira se não há
uma `MJSV_TOKEN` antiga no ambiente: `echo $MJSV_TOKEN`. Para voltar a usar o arquivo, rode
`unset MJSV_TOKEN`.
:::

## Sessões

```bash
mjsv session list
```

Lista as sessões de login da sua conta, com cliente, IP, data de criação e último uso.

## Logout

```bash
mjsv logout
```

Encerra a sessão no servidor e apaga a credencial local. Se o servidor não confirmar (sem rede, por
exemplo), a credencial local é apagada mesmo assim e o `mjsv` avisa.

O `logout` não revoga chaves de API. Para isso, use `mjsv token revoke`.
