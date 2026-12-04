---
title: Instalação
sidebar_position: 2
description: Como instalar, atualizar e remover o mjsv no Linux, macOS e Windows, e como ativar o autocompletar do shell.
---

# Instalação

## Linux e macOS: script de instalação

```bash
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | sh
```

O script:

1. detecta o sistema e a arquitetura;
2. descobre a última versão pelo arquivo `SHA256SUMS` da release mais recente;
3. baixa o binário daquela versão;
4. confere a soma SHA-256 **antes** de extrair. Se não conferir, nada é instalado;
5. instala em `/usr/local/bin` se você tiver permissão de escrita ali, ou em `~/.local/bin` se não
   tiver;
6. roda `mjsv --version` no fim, para você confirmar que deu certo.

Ele **nunca** chama `sudo` sozinho e não precisa de conta nem de token do GitHub: tudo sai dos
downloads públicos das releases. Se a pasta de destino não estiver no seu `PATH`, o script mostra a
linha `export PATH=...` que você precisa adicionar ao seu shell.

O script precisa de `curl` (ou do GNU Wget), `tar` e `sha256sum` ou `shasum`. O `wget` do BusyBox não
é aceito: no Alpine e em imagens Docker mínimas, instale o `curl` antes (`apk add curl`).

### Opções do script {#opcoes-do-script}

| Opção | Variável de ambiente | O que faz |
| --- | --- | --- |
| `--prefix DIR` | `MJSV_INSTALL_DIR` | Pasta onde o binário é instalado. |
| `--version vX.Y.Z` | `MJSV_VERSION` | Instala uma versão específica em vez da mais recente. Use a tag exata, com o `v` (ex.: `v0.3.1`). |

Se você passar a opção e a variável, a opção vence. Para passar opções pelo pipe, use `sh -s --`:

```bash
# Instala em ~/.local/bin, mesmo que /usr/local/bin seja gravável
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | sh -s -- --prefix ~/.local/bin

# Fixa a versão (útil em CI, para o pipeline não mudar sozinho)
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | sh -s -- --version v0.3.1

# O mesmo, pelas variáveis (elas valem para o sh, não para o curl)
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | MJSV_INSTALL_DIR="$HOME/bin" sh
```

Se algo falhar, a mensagem de erro diz em que etapa parou (manifesto, download, verificação,
extração ou instalação), qual URL estava sendo baixada e o que o `curl` respondeu.

## Download manual

Cada [release no GitHub](https://github.com/majesticsv/mjsv-cli/releases) tem um arquivo por
plataforma, mais o `SHA256SUMS` com as somas de todos:

| Plataforma | Arquivo |
| --- | --- |
| Linux x86_64 (estático) | `mjsv-vX.Y.Z-x86_64-unknown-linux-musl.tar.gz` |
| Linux aarch64 / ARM64 (estático) | `mjsv-vX.Y.Z-aarch64-unknown-linux-musl.tar.gz` |
| macOS Intel | `mjsv-vX.Y.Z-x86_64-apple-darwin.tar.gz` |
| macOS Apple Silicon | `mjsv-vX.Y.Z-aarch64-apple-darwin.tar.gz` |
| Windows x86_64 | `mjsv-vX.Y.Z-x86_64-pc-windows-msvc.zip` |

Os binários de Linux são estáticos (musl): não dependem da versão da glibc e rodam em qualquer
distribuição.

Exemplo no Linux x86_64, conferindo a soma antes de instalar:

```bash
VERSAO=v0.3.1
ALVO=x86_64-unknown-linux-musl
BASE="https://github.com/majesticsv/mjsv-cli/releases/download/$VERSAO"

curl -fLO "$BASE/mjsv-$VERSAO-$ALVO.tar.gz"
curl -fLO "$BASE/SHA256SUMS"
grep " mjsv-$VERSAO-$ALVO.tar.gz\$" SHA256SUMS | sha256sum -c -   # no macOS: shasum -a 256 -c -

tar -xzf "mjsv-$VERSAO-$ALVO.tar.gz"
mkdir -p ~/.local/bin
install -m 0755 "mjsv-$VERSAO-$ALVO/mjsv" ~/.local/bin/mjsv
```

:::note macOS
Se você baixou o arquivo pelo navegador, o macOS pode bloquear o binário na primeira execução
(Gatekeeper). Veja como liberar em [Solução de problemas](./solucao-de-problemas.md#macos-bloqueou-o-binario).
Pelo script ou pelo `curl` isso não acontece.
:::

### Windows

O script de instalação não roda no Windows. Baixe o `mjsv-vX.Y.Z-x86_64-pc-windows-msvc.zip` da
[página de releases](https://github.com/majesticsv/mjsv-cli/releases), extraia o `mjsv.exe` para uma
pasta e adicione essa pasta ao `PATH`. Pelo PowerShell:

```powershell
$versao = "v0.3.1"
$zip = "mjsv-$versao-x86_64-pc-windows-msvc.zip"
Invoke-WebRequest "https://github.com/majesticsv/mjsv-cli/releases/download/$versao/$zip" -OutFile $zip
Expand-Archive $zip -DestinationPath "$env:LOCALAPPDATA\mjsv"

# Adiciona a pasta do mjsv.exe ao PATH do seu usuário
$pasta = "$env:LOCALAPPDATA\mjsv\mjsv-$versao-x86_64-pc-windows-msvc"
$path = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$path;$pasta", "User")
```

Abra um novo terminal e rode `mjsv --version`. No Windows Terminal, o `mjsv` usa os desenhos em
Unicode; no console antigo (conhost), usa a versão em ASCII.

## Compilando do código-fonte

Você precisa do [Rust](https://www.rust-lang.org/tools/install) (toolchain estável) e do `git`:

```bash
git clone https://github.com/majesticsv/mjsv-cli.git
cd mjsv-cli
cargo install --path crates/mjsv --locked
```

O binário vai para `~/.cargo/bin/mjsv`.

## Conferindo a instalação

```bash
mjsv --version
```

Rodar `mjsv` sem argumentos mostra a tela inicial e a lista de comandos.

## Atualizando

O `mjsv` não se atualiza sozinho. Para atualizar, rode o script de instalação de novo: ele baixa a
versão mais recente e substitui o binário. Se você instalou com `--prefix`, repita a mesma opção.

```bash
curl -q -fsSL https://raw.githubusercontent.com/majesticsv/mjsv-cli/master/install.sh | sh
mjsv --version
```

Se você compilou do código-fonte, rode `git pull` e o mesmo `cargo install` de novo.

## Desinstalando

1. Encerre a sessão e revogue as chaves de API que não vai mais usar (veja
   [Autenticação](./autenticacao.md)):

   ```bash
   mjsv logout
   mjsv token list
   mjsv token revoke Ay3fW
   ```

2. Apague o binário:

   ```bash
   rm "$(command -v mjsv)"
   ```

3. Se quiser, apague também a configuração e a credencial guardadas:

   | Sistema | Pasta |
   | --- | --- |
   | Linux | `~/.config/mjsv` (ou `$XDG_CONFIG_HOME/mjsv`) |
   | macOS | `~/Library/Application Support/mjsv` |
   | Windows | `%APPDATA%\mjsv` |

## Autocompletar do shell

O `mjsv completions <shell>` gera o script de autocompletar para `bash`, `zsh`, `fish`,
`powershell` e `elvish`. Ele não precisa de login nem de rede.

```bash
# bash (só para o seu usuário; precisa do pacote bash-completion)
mkdir -p ~/.local/share/bash-completion/completions
mjsv completions bash > ~/.local/share/bash-completion/completions/mjsv

# zsh: gere o arquivo numa pasta do fpath
mkdir -p ~/.zfunc
mjsv completions zsh > ~/.zfunc/_mjsv
# e no ~/.zshrc, antes do compinit:
#   fpath=(~/.zfunc $fpath)
#   autoload -Uz compinit && compinit

# fish
mjsv completions fish > ~/.config/fish/completions/mjsv.fish
```

No PowerShell, adicione ao seu `$PROFILE`:

```powershell
mjsv completions powershell | Out-String | Invoke-Expression
```

Abra um novo terminal depois de configurar.
