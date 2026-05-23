# MEDIX - Painel de Controle de Agendamentos (NoSQL)

Este projeto é um dashboard responsivo desenvolvido para a **Sprint 4**, focado no gerenciamento de agendamentos de consultas e exames utilizando um banco de dados não-relacional (**MongoDB Atlas**)[cite: 2, 3]. A aplicação permite realizar todas as operações de CRUD diretamente na nuvem de forma dinâmica e fluida.

## Tecnologias Utilizadas

- **Front-end:** HTML, CSS, JS
- **Back-end:** Node.js com Express
- **Banco de Dados:** MongoDB Atlas utilizando o Driver Oficial `mongodb`.

---

## Como Rodar o Projeto Localmente

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

- Node.js (Versão 16 ou superior)

### 1. Instalar as Dependências

```bash
npm install
```

### 2. Iniciar o Servidor Backend

```bash
node server.js
```

Ao iniciar, o terminal deverá exibir a seguinte mensagem confirmando o sucesso da conexão com a nuvem:

```bash
> Backend rodando em http://localhost:3000
> -> Conectado com sucesso ao MongoDB Atlas! DB: medix_nosql
```

### 4. Abrir a Interface

Com o servidor rodando em segundo plano, basta abrir o arquivo `/front/index.html` diretamente em qualquer navegador.

---

## Demonstração de Testes (Passo a Passo para Validação)

Para provar o funcionamento da arquitetura integrada ao MongoDB Compass ou Atlas, siga estes passos durante a validação:

1. **CREATE (Inserção):** Clique no botão "Novo Agendamento". O modal popup irá abrir. Preencha os dados do paciente e clique em Salvar no MongoDB. Dê um Refresh no seu MongoDB Compass e verifique o documento gerado no final da coleção com seu respectivo ID.
2. **READ (Consulta/Filtro):** Utilize a barra de pesquisa no topo da página para filtrar por nome de paciente ou especialidade. A interface faz uma busca usando expressões regulares (`$regex`) direto na base NoSQL.
3. **UPDATE (Edição):** Clique em Editar no card de qualquer agendamento. O modal abrirá com os dados preenchidos. Altere o Status ou o Médico e salve. Verifique a alteração em tempo real no banco.
4. **DELETE (Exclusão):** Clique em Deletar e confirme o alerta. O documento será removido imediatamente da sua coleção do MongoDB.

---

## Integrantes do Grupo

- **Arthur Thomas Mariano de Souza** - RM 561061
- **Davi Cavalcanti Jorge** - RM 559873
- **Mateus da Silveira Lima** - RM 559728
