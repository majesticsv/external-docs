---
sidebar_position: 6
title: Banco de dados
description: Onde ficam os dados do banco do servidor de jogo, como usá-los em plugins e mods, como abrir o banco no DBeaver, HeidiSQL, DataGrip, Workbench ou no terminal e como fazer uma cópia.
---

# Banco de dados

Alguns plugins e mods guardam dados num banco de dados, em vez de arquivos: permissões (LuckPerms), economia,
proteções de terreno, estatísticas. Se o servidor tem um banco, os dados de conexão ficam na aba **Database**.

Para ver e gerenciar os bancos, você precisa da permissão **Gerenciar bancos de dados**. Veja
[Equipe e permissões](../conta/equipe-e-permissoes.md#permissões).

## Dados de conexão

A aba **Database** mostra:

| Campo | Para que serve |
| --- | --- |
| **Host** | Endereço do servidor de banco de dados. |
| **Porta** | Porta do banco. |
| **Usuário** | Usuário do banco, exclusivo deste servidor. |
| **Senha** | Senha do usuário. Copie pelo painel, sem digitar. |

Não é possível criar bancos de dados pelo painel. Pelo [CLI](../cli/comandos/servidores-de-jogos.md#bancos-de-dados),
`mjsv gs databases SERVICO` lista os bancos do servidor e `mjsv gs db password SERVICO NOME` mostra a senha de um
banco. Cada consulta de senha fica no [registro de auditoria](../conta/auditoria.md). Em caso de dúvida,
[abra um ticket](../protecao-e-suporte/suporte.md).

:::warning

A senha do banco dá acesso a todos os dados dele. Não publique prints da aba **Database** nem arquivos de
configuração com a senha, por exemplo ao pedir ajuda num fórum.

:::

## Usar o banco num plugin ou mod

Cada plugin tem o próprio arquivo de configuração, mas os campos são sempre os mesmos: tipo (MySQL ou MariaDB),
endereço, porta, nome do banco, usuário e senha. Edite o arquivo pelo [gerenciador de arquivos](./arquivos-e-sftp.md#gerenciador-de-arquivos)
e reinicie o servidor.

Exemplo no `plugins/LuckPerms/config.yml`:

```yaml
storage-method: MySQL

data:
  address: HOST:PORTA
  database: NOME_DO_BANCO
  username: USUARIO
  password: 'SENHA'
```

Use aspas simples na senha se ela tiver caracteres especiais. Se o plugin pedir o nome do banco e ele não
aparecer na aba **Database**, consulte `mjsv gs databases SERVICO`.

Depois de reiniciar, confira no [console](./visao-geral.md#console) se o plugin conectou. Mensagens como
`Access denied` indicam usuário ou senha errados; `Communications link failure` ou `Connection refused`, host ou
porta errados.

## Abrir o banco no seu computador

Para ver e editar as tabelas, use um cliente de banco de dados com os dados da aba **Database**. Escolha o tipo
**MySQL** (ou **MariaDB**) ao criar a conexão. Os nomes dos menus abaixo são os da interface em inglês.

![Correspondência entre os campos Host, Porta, Usuário e Senha da aba Database e os campos de uma nova conexão MySQL no DBeaver](./img/cliente-banco.png)

*Ilustração com dados de exemplo.*

| Programa | Sistema | Como criar a conexão |
| --- | --- | --- |
| [DBeaver](https://dbeaver.io/) | Windows, macOS, Linux | **Database > New Database Connection > MySQL**. Preencha **Server Host**, **Port**, **Username** e **Password**. Na primeira vez, ele oferece baixar o driver. |
| [HeidiSQL](https://www.heidisql.com/) | Windows | **Nova** sessão, tipo de rede **MariaDB or MySQL (TCP/IP)**. Preencha **Hostname / IP**, **Usuário**, **Senha** e **Porta**. |
| [DataGrip](https://www.jetbrains.com/datagrip/) | Windows, macOS, Linux | **+ > Data Source > MySQL**. Preencha **Host**, **Port**, **User** e **Password**. |
| [MySQL Workbench](https://www.mysql.com/products/workbench/) | Windows, macOS, Linux | **+** ao lado de **MySQL Connections**. Preencha **Hostname**, **Port**, **Username** e clique em **Store in Vault** para a senha. |

Pelo terminal, com o cliente `mysql` ou `mariadb` instalado:

```bash
mysql -h HOST -P PORTA -u USUARIO -p NOME_DO_BANCO
```

O `-p` sem valor faz o cliente pedir a senha. Note que `-P` maiúsculo é a porta e `-p` minúsculo é a senha.

:::info

Se a conexão do seu computador não abrir (tempo esgotado), mas o plugin no servidor conecta normalmente, o
banco pode não aceitar conexões de fora. Nesse caso, [abra um ticket](../protecao-e-suporte/suporte.md).

:::

:::danger

Mudar ou apagar tabelas com o servidor ligado pode corromper os dados do plugin. Pare o servidor antes de
editar e faça uma [cópia do banco](#cópia-do-banco).

:::

## Cópia do banco

Os planos não incluem backup, e a [cópia dos arquivos](./arquivos-e-sftp.md#cópias-de-segurança) **não** inclui
o banco de dados. Faça a cópia do banco separadamente:

- **Terminal:** o `mysqldump` gera um arquivo `.sql` com tudo:

  ```bash
  mysqldump -h HOST -P PORTA -u USUARIO -p --single-transaction NOME_DO_BANCO > backup-banco.sql
  ```

  Para restaurar: `mysql -h HOST -P PORTA -u USUARIO -p NOME_DO_BANCO < backup-banco.sql`.

- **DBeaver:** clique com o botão direito no banco e use **Tools > Dump database**. Para restaurar,
  **Tools > Restore database**.
- **HeidiSQL:** **Tools > Export database as SQL**. Para restaurar, abra o `.sql` e execute.
- **MySQL Workbench:** **Server > Data Export** e **Server > Data Import**.

Guarde a cópia junto com a dos arquivos e faça as duas no mesmo momento, de preferência com o servidor parado:
assim o mundo e os dados dos plugins ficam em sincronia.
