---
title: CLI mjsv
slug: /cli
description: O mjsv é a linha de comando da Majestic para gerenciar VPS, servidores de jogos, firewall, pedidos e tickets pelo terminal.
---

# CLI mjsv

O `mjsv` é a linha de comando da Majestic. Ele conversa com a mesma API que o painel usa, então quase
tudo o que você faz no painel você também consegue fazer pelo terminal, num script ou num pipeline
de CI.

```bash
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | sh
mjsv login
mjsv vm list
```

## O que dá para fazer

- **Conta e organizações**: login, perfil, membros, cargos, convites, serviços contratados,
  notificações, chaves SSH e chaves de API.
- **VPS**: ligar, desligar e reiniciar, ver métricas, reinstalar a partir de uma imagem, trocar a
  senha de root, mover de rede privada e configurar o firewall, inclusive as faixas de gameguard.
- **Rede e armazenamento**: IPs elásticos, redes privadas (VPCs), volumes extras e serviços de
  proteção anti-DDoS.
- **Servidores de jogos**: energia, arquivos, bancos de dados, agendamentos, variáveis de
  inicialização, add-ons e modpacks.
- **Pedidos e pagamentos**: catálogo de produtos, simulação de preço, criação e pagamento de
  pedidos, cupons e faturas em PDF.
- **Tickets**: abrir, responder, fechar e reabrir chamados de suporte.

A lista completa, por assunto, está em [Comandos](/cli/comandos).

## Feito para gente e para script

- **No terminal**, a saída é legível: tabelas com o estado colorido, cartões de detalhe e erros que
  dizem qual comando resolve. Antes de qualquer coisa destrutiva, o `mjsv` pede confirmação.
- **Em script**, `--output json` (ou `yaml`) devolve a resposta da API sem enfeites, `--yes`
  confirma operações sem perguntar e `--print-request` mostra a requisição sem enviá-la. Veja
  [Automação e agentes de IA](./automacao-e-agentes.md).

Toda ajuda também está no próprio binário: `mjsv --help` e `mjsv <comando> --help`.

## Código aberto

O `mjsv` é escrito em Rust e tem o código aberto sob a licença MIT, em
[github.com/majesticsv/mjsv-cli](https://github.com/majesticsv/mjsv-cli). Bugs e sugestões são
bem-vindos nas [issues](https://github.com/majesticsv/mjsv-cli/issues).

## Plataformas

Cada [release](https://github.com/majesticsv/mjsv-cli/releases) traz binários prontos para:

| Sistema | Arquiteturas |
| --- | --- |
| Linux (binário estático, roda em qualquer distribuição) | x86_64 e aarch64 (ARM64) |
| macOS | Intel (x86_64) e Apple Silicon (aarch64) |
| Windows | x86_64 |

O script de instalação cobre Linux e macOS. No Windows, baixe o `.zip` da release (veja
[Instalação](./instalacao.md#windows)).

## Próximos passos

1. [Instale o `mjsv`](./instalacao.md).
2. [Faça login](./autenticacao.md) e escolha a organização.
3. Conheça a [configuração](./configuracao.md) e os [comandos](/cli/comandos).
