---
title: Solução de problemas
sidebar_position: 7
description: Erros comuns do mjsv (403, 401, organização errada, comando não encontrado, Gatekeeper no macOS) e como pedir ajuda.
---

# Solução de problemas

## 403: acesso negado ao usar uma VPS ou servidor de jogo

```text
acesso negado a /vm/Zk81p (enviado MJSV-TargetType: VIRTUALMACHINE, MJSV-TargetId: Zk81p)
```

A causa mais comum é passar o **id da VM** no lugar do **id do serviço**. Os comandos `mjsv vm`,
`mjsv gs`, `mjsv eip` e os `--vm`/`--service` dos outros comandos recebem o id da coluna `SERVICE`:

```bash
mjsv vm list          # use o valor da coluna SERVICE
mjsv vm show s4Lm8
```

Se o id está certo, confira se você está na organização dona do serviço (veja
[Organização errada](#organizacao-errada)) e se o seu cargo na organização tem permissão para aquela
ação. Rodar o mesmo comando com `--print-request` mostra exatamente o que seria enviado.

## 401: sessão expirada ou token revogado

```text
sessão expirada ou token revogado — rode `mjsv login`
```

A credencial não vale mais: a sessão expirou, você fez `mjsv login` em outra máquina (o login novo
substitui a sessão anterior do CLI) ou a chave de API foi revogada.

- Rode `mjsv login` de novo.
- Se você usa `MJSV_TOKEN`, ela vence o arquivo de credenciais. Confira se não ficou uma chave antiga
  no ambiente (`echo $MJSV_TOKEN`) e, se for o caso, rode `unset MJSV_TOKEN` ou troque o valor.
- No CI, crie uma chave nova com `mjsv token create` e atualize o segredo.

## Organização errada ou nenhuma selecionada {#organizacao-errada}

```text
nenhuma organização selecionada — rode `mjsv org list` e depois `mjsv org use <id>`
```

```bash
mjsv org list          # a corrente aparece com *
mjsv org use Qx7mP     # grava a organização padrão
mjsv whoami            # confira a linha "Organização"
```

Para um comando só, use `--org`. Lembre que `MJSV_ORG`, se estiver definida, vence o `mjsv org use`:
se a organização "não muda", confira `echo $MJSV_ORG`.

Se aparecer "organização ... não pertence a esta conta", o id está errado ou você está autenticado
com outra conta: confira com `mjsv whoami`.

## `mjsv: command not found`

O binário foi instalado numa pasta que não está no seu `PATH`. Sem permissão de escrita em
`/usr/local/bin`, o script de instalação usa `~/.local/bin`. Adicione a pasta ao `PATH` no arquivo de
configuração do seu shell (`~/.bashrc`, `~/.zshrc`...):

```bash
export PATH="$HOME/.local/bin:$PATH"
```

Abra um novo terminal e rode `mjsv --version`. Se você instalou com `--prefix`, use a pasta que passou.

## macOS bloqueou o binário {#macos-bloqueou-o-binario}

Se você baixou o `.tar.gz` pelo navegador, o macOS marca o arquivo como baixado da internet e o
Gatekeeper pode impedir a execução com um aviso de que o desenvolvedor não pode ser verificado.
Remova a marca do binário extraído:

```bash
xattr -d com.apple.quarantine ./mjsv
```

Instalando pelo script ou baixando com `curl`, isso não acontece.

## "exige um terminal" ou "confirme com --yes"

```text
esta pergunta exige um terminal — em script, passe --yes
```

O comando precisava perguntar algo (uma confirmação ou a senha do login), mas não há terminal
interativo, como num script ou no CI. Para confirmações, passe `--yes`; para autenticar, use
`MJSV_TOKEN`. Com `--output json` ou `yaml`, comandos destrutivos sempre exigem `--yes`. Veja
[Automação e agentes de IA](./automacao-e-agentes.md).

## O script de instalação falhou

A mensagem diz a etapa e a URL. Os casos mais comuns:

- **"o wget instalado não é o GNU Wget"**: imagens Alpine e mínimas vêm com o wget do BusyBox, que o
  script não usa. Instale o `curl` (`apk add curl`) e rode de novo.
- **"a soma SHA-256 ... NÃO confere"**: o download veio corrompido ou alterado, e nada foi instalado.
  Tente de novo; se persistir, verifique proxy ou antivírus que inspecionam downloads.
- **"não foi possível gravar"**: sem permissão na pasta de destino. Use `--prefix ~/.local/bin`.

## Ver mais detalhes

`-v` mostra mais log no stderr e `-vv` mostra o log de depuração:

```bash
mjsv vm show s4Lm8 -vv
```

## Ajuda e relato de bugs

- **Bug ou sugestão no `mjsv`**: abra uma issue em
  [github.com/majesticsv/mjsv-cli/issues](https://github.com/majesticsv/mjsv-cli/issues). Inclua a
  saída de `mjsv --version`, o sistema operacional, o comando que você rodou e o erro. A saída de
  `--print-request` ajuda bastante e não inclui a sua credencial. Antes de colar logs, confira se não
  há dados que você não quer tornar públicos.
- **Instabilidade nos serviços**: veja a página de status em
  [status.mjsv.io](https://status.mjsv.io).
- **Problema com um serviço contratado**: abra um ticket pelo painel ou com
  [`mjsv ticket open`](./comandos/tickets.md).
- **Comunidade**: fale com a gente no [Discord](https://discord.gg/DTtEnAfBac).
- **E-mail**: [contato@mjsv.io](mailto:contato@mjsv.io). Veja [Suporte](../protecao-e-suporte/suporte.md).
