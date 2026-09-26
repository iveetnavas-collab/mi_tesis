# 🏫 Sistema de Gestão de Informação — Escola de Autismo "Haydée Santamaría Cuadrado"

Sistema web desenvolvido como parte do Trabalho de Diploma do curso de **Engenharia Informática**, com o objetivo de contribuir para a melhoria da gestão das informações pedagógicas, administrativas e de acompanhamento dos estudantes da Escola de Autismo **"Haydée Santamaría Cuadrado"**, em Holguín, Cuba.

## 📌 Sobre o projeto

O sistema foi desenvolvido para centralizar e organizar informações que anteriormente poderiam ser gerenciadas por meio de documentos físicos, planilhas e arquivos digitais separados.

A aplicação permite registrar e consultar informações dos estudantes, docentes e usuários, além de acompanhar o histórico e as avaliações dos estudantes e gerenciar diferentes atividades da instituição.

O projeto possui uma arquitetura separada entre **frontend e backend**, com comunicação através de uma API REST e persistência dos dados em **PostgreSQL**.

---

## 🎯 Objetivo

Desenvolver uma ferramenta informática que contribua para melhorar a **gestão da informação docente** na Escola de Autismo "Haydée Santamaría Cuadrado".

O sistema busca facilitar:

* Centralização das informações;
* Consulta dos dados dos estudantes;
* Atualização dos registros;
* Acompanhamento da evolução dos estudantes;
* Gestão de docentes e usuários;
* Registro de avaliações;
* Organização de grupos;
* Registro de atividades institucionais;
* Geração de informações estatísticas.

---

## ⚙️ Funcionalidades

### 👤 Autenticação e usuários

* Login de usuários;
* Cadastro de usuários;
* Consulta de usuários;
* Edição de usuários;
* Exclusão de usuários;
* Alteração de senha;
* Controle de acesso de acordo com o papel do usuário.

O sistema trabalha principalmente com os papéis:

* **Administrador**
* **Maestro/Docente**

---

### 👨‍🎓 Gestão de estudantes

* Cadastro de estudantes;
* Consulta da lista de estudantes;
* Visualização do expediente individual;
* Edição dos dados do estudante;
* Exclusão de estudantes;
* Registro de informações pessoais;
* Registro de informações familiares;
* Registro de informações diagnósticas;
* Consulta do histórico do estudante.

---

### 📋 Expediente do estudante

O expediente individual permite visualizar diferentes informações relacionadas ao estudante, incluindo:

* Dados pessoais;
* Informações do ambiente familiar;
* Informações diagnósticas;
* Observações;
* Histórico;
* Avaliações periódicas.

---

### 📊 Avaliações e acompanhamento

O sistema permite registrar avaliações relacionadas aos estudantes, incluindo:

* Área avaliada;
* Qualificação;
* Observações;
* Período;
* Data da avaliação.

As avaliações podem ser consultadas dentro do expediente individual do estudante.

---

### 🧠 Instrumento IDEA / PEI

O sistema possui um módulo destinado à avaliação através do **Inventário IDEA**, integrado ao acompanhamento dos estudantes.

O instrumento contempla áreas relacionadas a:

#### Área Social

* Relação Social;
* Referência Conjunta;
* Intersubjetividade.

#### Comunicação

* Funções Comunicativas;
* Linguagem Expressiva;
* Linguagem Receptiva.

#### Antecipação e Flexibilidade

* Antecipação;
* Flexibilidade;
* Sentido da Atividade.

#### Simbolização

* Ficção;
* Imitação;
* Suspensão.

---

### 👩‍🏫 Gestão de docentes

O sistema permite:

* Cadastrar docentes;
* Consultar docentes;
* Editar docentes;
* Excluir docentes;
* Registrar especialidade;
* Registrar informações de contato.

---

### 🏫 Gestão de grupos

Permite administrar informações relacionadas aos grupos da instituição, incluindo cadastro, consulta, edição e exclusão.

---

### 👨‍👩‍👧 Escola Familiar

Módulo destinado ao registro das atividades realizadas com familiares, permitindo registrar informações como:

* Tema;
* Data;
* Número de participantes;
* Pontos tratados;
* Compromissos;
* Observações.

---

### 🛠️ Oficinas metodológicas

Permite registrar e administrar oficinas metodológicas realizadas na instituição, incluindo:

* Tema;
* Data;
* Objetivo;
* Acordos;
* Facilitador.

---

### 📈 Relatórios e estatísticas

O sistema apresenta informações estatísticas utilizando gráficos para facilitar a visualização dos dados cadastrados.

Entre as informações apresentadas estão:

* Distribuição dos estudantes por sexo;
* Prevalência por tipo de diagnóstico relacionado ao TEA;
* Informações estatísticas gerais dos estudantes.

A visualização dos gráficos é realizada utilizando **Recharts**.

---

## 🏗️ Arquitetura

O projeto está organizado em duas partes principais:

```text
tesis-ivett/
│
├── cliente/
│   └── client/
│       ├── src/
│       │   ├── components/
│       │   ├── assets/
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       ├── package.json
│       ├── vite.config.js
│       └── postcss.config.js
│
├── servidor/
│   ├── models/
│   ├── routes/
│   ├── db.js
│   ├── index.js
│   └── package.json
│
└── .gitignore
```

### Frontend

Desenvolvido com:

* React;
* React Router;
* Vite;
* Tailwind CSS;
* Axios;
* Recharts.

O frontend contém os componentes responsáveis pela interface e interação com os usuários.

### Backend

Desenvolvido com:

* Node.js;
* Express;
* Sequelize;
* PostgreSQL;
* CORS;
* bcrypt;
* dotenv.

O backend disponibiliza uma API REST para comunicação com o frontend e gerenciamento dos dados.

---

## 🗄️ Banco de dados

O sistema utiliza **PostgreSQL** como sistema gerenciador de banco de dados.

A comunicação com o banco é realizada através do **Sequelize ORM**.

Entre os modelos encontrados no projeto estão:

```text
Usuario
Estudiante
Docente
Grupo
Historial
Evaluacion
InstrumentoIdea
Taller
EscuelaFamiliar
Incidencia
```

A aplicação realiza a sincronização dos modelos com o banco de dados através do Sequelize.

---

## 🔌 API REST

O backend organiza os recursos através de diferentes endpoints:

```text
/api/usuarios
/api/estudiantes
/api/grupos
/api/docentes
/api/historial
/api/evaluaciones
/api/talleres
/api/escuela-familiar
/api/instrumento-idea
```

Esses endpoints permitem realizar operações de consulta e gerenciamento dos diferentes módulos do sistema.

---

## 🔐 Segurança

Entre os mecanismos implementados no projeto estão:

* Autenticação através de login;
* Controle de acesso por papel de usuário;
* Proteção de determinadas funcionalidades de acordo com o papel;
* Criptografia de senhas utilizando **bcrypt**;
* Comunicação entre frontend e backend através de API.

---

## 🛠️ Tecnologias utilizadas

### Frontend

| Tecnologia   | Utilização                          |
| ------------ | ----------------------------------- |
| React        | Desenvolvimento da interface        |
| React Router | Navegação entre páginas             |
| Vite         | Ambiente de desenvolvimento e build |
| Tailwind CSS | Estilização da interface            |
| Axios        | Comunicação HTTP                    |
| Recharts     | Gráficos e estatísticas             |

### Backend

| Tecnologia | Utilização                            |
| ---------- | ------------------------------------- |
| Node.js    | Ambiente de execução                  |
| Express    | Desenvolvimento da API REST           |
| Sequelize  | ORM para PostgreSQL                   |
| PostgreSQL | Banco de dados                        |
| bcrypt     | Criptografia de senhas                |
| CORS       | Comunicação entre frontend e backend  |
| dotenv     | Configuração de variáveis de ambiente |

### Ferramentas

* Git
* GitHub
* Visual Studio Code

---

## 🚀 Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/iveetnavas-collab/tesis-ivett.git
```

```bash
cd tesis-ivett
```

### 2. Configurar o banco de dados

É necessário ter o **PostgreSQL** instalado e em execução.

Crie um banco de dados para o sistema.

As informações de conexão utilizadas pelo backend estão configuradas no arquivo:

```text
servidor/db.js
```

> Para ambientes de produção, recomenda-se utilizar variáveis de ambiente para proteger as credenciais do banco de dados.

### 3. Instalar as dependências do servidor

```bash
cd servidor
npm install
```

Executar o backend:

```bash
npm run dev
```

O servidor é executado na porta:

```text
5000
```

### 4. Instalar as dependências do cliente

Em outro terminal:

```bash
cd cliente/client
npm install
```

Executar o frontend:

```bash
npm run dev
```

O Vite disponibilizará a aplicação no endereço indicado pelo terminal.

---

## 📚 Contexto acadêmico

Este sistema foi desenvolvido como parte do Trabalho de Diploma:

**"Desarrollo de un Sistema de Gestión de Información para la Escuela de Autismo 'Haydée Santamaría Cuadrado'"**

**Autora:** Ivett María Navas Guerrero
**Curso:** Engenharia Informática
**Área:** Tecnologia da Informação / Desenvolvimento de Sistemas

### Problema de pesquisa

> ¿Cómo mejorar la gestión de la información docente en la Escuela de Autismo “Haydée Santamaría Cuadrado” de Holguín?

### Objetivo geral

Desenvolver uma ferramenta informática que contribua para melhorar a gestão da informação docente na Escola de Autismo "Haydée Santamaría Cuadrado".

---

## 👩‍💻 Desenvolvedora

**Ivett María Navas Guerrero**

Engenheira Informática | Desenvolvimento Web

Conhecimentos em:

* JavaScript;
* React;
* Node.js;
* Express;
* PostgreSQL;
* Sequelize;
* Git/GitHub;
* Desenvolvimento de APIs REST;
* Desenvolvimento frontend e backend.

📍 Curitiba, Paraná, Brasil

---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos.
