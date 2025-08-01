# Projeto SGHSS VidaPlus (Back-end)
Rubens dos Santos Marcondes
RU:4478464
Protótipo de Back-end para o Sistema de Gestão Hospitalar e de Serviços de Saúde (SGHSS) da instituição VidaPlus, desenvolvido como parte do Projeto Multidisciplinar.

## Funcionalidades Implementadas

* **Autenticação de Usuários:** Cadastro (`/register`) e Login (`/login`) com tokens JWT.
* **Controle de Acesso:** Rotas de agendamento protegidas, acessíveis apenas com um token válido.
* **Gestão de Agendamentos:**
    * Endpoint para agendar uma nova consulta.
    * Endpoint para verificar horários disponíveis de um profissional em uma data específica.

## Tecnologias Utilizadas

* **Node.js com TypeScript**
* **Express.js** para o servidor API REST
* **PostgreSQL** como banco de dados relacional
* **Docker e Docker Compose** para containerização e orquestração do ambiente
* **JSON Web Token (JWT)** para autenticação
* **bcrypt.js** para hashing de senhas

## Pré-requisitos

* [Node.js](https://nodejs.org/) (versão 18+)
* [Docker](https://www.docker.com/products/docker-desktop/)

## Como Executar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/RubensGF1995/sghss-backend.git]
    cd sghss-backend
    ```

2.  **Crie o arquivo `.env`** na raiz do projeto, baseado no conteúdo do arquivo `.env.example` (se você criar um) ou copie o conteúdo da seção `.env` deste guia.

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie os containers Docker (API + Banco de Dados):**
    ```bash
    docker-compose up --build -d
    ```
    A API estará rodando em `http://localhost:3000`.

## Documentação da API

### Autenticação

---

#### `POST /api/auth/register`

Registra um novo usuário (Paciente, Profissional ou Admin).

**Corpo da Requisição:**
```json
{
  "name": "Nome Completo do Usuário",
  "email": "usuario@email.com",
  "password": "senhaForte123",
  "role": "Paciente"
}