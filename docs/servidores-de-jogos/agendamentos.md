---
sidebar_position: 4
title: Agendamentos
description: Como criar tarefas automáticas no servidor de jogo, como reiniciar todo dia ou enviar um comando.
---

# Agendamentos

A aba **Agendamentos** roda tarefas no servidor sozinha, no horário que você escolher. Exemplos comuns:
reiniciar o servidor toda madrugada, ou avisar os jogadores no chat antes de um reinício.

## Criar um agendamento

1. Na aba **Agendamentos**, clique em **Novo Agendamento**.
2. Dê um **Nome do Agendamento**, por exemplo "Reinício diário".
3. Escolha a frequência:
   - **A cada X minutos**
   - **A cada X horas**
   - **Todos os dias às X**
   - **Toda semana no dia X às Y**
   - **Todo mês no dia X às Y**
4. Se quiser, marque **Executar apenas quando o servidor estiver online**.
5. Salve.

![Janela Novo Agendamento, com o nome, o tipo de agendamento e as opções de execução](./img/novo-agendamento.png)

Prefere escrever a expressão cron? Use o **Modo Expert - Cron Manual**, com os cinco campos de sempre
(minuto, hora, dia do mês, mês e dia da semana). A **Pré-visualização** mostra quando o agendamento vai rodar.

## Adicionar tarefas

Um agendamento pode ter várias tarefas, executadas em ordem. Abra o agendamento para editar e adicione:

| Tarefa | O que faz |
| --- | --- |
| **Executar Comando** | Envia um comando ao console, como `say Reiniciando em 1 minuto`. |
| **Ação de Energia** | Inicia, reinicia, para ou força a parada do servidor. |

Cada tarefa tem um campo **Delay (segundos)**: quanto esperar depois da tarefa anterior antes de rodar esta.

### Exemplo: reinício diário com aviso

1. Crie o agendamento com **Todos os dias às X**, no horário de menos movimento.
2. Adicione a tarefa **Executar Comando** com a mensagem de aviso do seu jogo.
3. Adicione a tarefa **Ação de Energia** para reiniciar, com **Delay (segundos)** de `60`, para dar um minuto aos
   jogadores.

## Acompanhar e editar

Cada agendamento mostra a **Última execução** e a **Próxima execução**. Ao editar, você pode desligar o
**Agendamento ativo** para pausá-lo sem apagar, mudar a frequência ou excluir o agendamento e todas as tarefas
dele.
