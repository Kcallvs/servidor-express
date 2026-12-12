# SistAut — Servidor de Autenticação

Servidor desenvolvido com **Node.js e Express**, responsável pelos serviços de autenticação de usuários e gerenciamento de tarefas.

O SistAut funciona de forma independente e disponibiliza uma API REST que permite a comunicação com aplicações desenvolvidas em diferentes frameworks e linguagens de programação, utilizando requisições HTTP e dados no formato JSON.

## Tecnologias utilizadas

- Node.js
- Express
- Nodemon
- JavaScript
- JWT (JSON Web Token)
- Passport
- bcrypt-nodejs
- Swagger

## Estrutura do projeto

```text
sservidor-express/
├── api/
│   ├── tarefas.js
│   └── usuarios.js
├── config/
│   ├── middlewares.js
│   ├── passport.js
│   └── routes.js
├── dados/
│   ├── usuarios.json
│   └── tarefas.json
├── docs/
│   └── swagger.js
├── .env.example
├── .gitignore
├── index.js
├── nodemon.json
├── package.json
└── package-lock.json
```

A pasta `dados/` armazena os registros de usuários e tarefas em arquivos JSON. Esses arquivos são criados localmente e não são enviados ao GitHub.

## Pré-requisitos

Antes de iniciar, é necessário instalar:

- Node.js
- npm
- Git

## 1. Clonar o repositório

```bash
git clone https://github.com/Kcallvs/servidor-express.git
```

Entre na pasta:

```bash
cd servidor-express
```

## 2. Instalar as dependências

```bash
npm install
```

Esse comando instala as dependências necessárias para executar o servidor.

## 3. Configurar a autenticação

O projeto utiliza uma chave chamada `authSecret` para a autenticação JWT.

Crie um arquivo `.env` a partir do modelo `.env.example`.

### Linux

```bash
cp .env.example .env
```

### Windows (PowerShell)

```powershell
Copy-Item .env.example .env
```

Abra o arquivo `.env` e configure sua chave secreta.

Exemplo:

```javascript
module.exports = {
    authSecret: "SUA_CHAVE_SECRETA"
};
```

**Importante:**
- Todos os serviços que compartilham a mesma autenticação devem utilizar uma chave secreta compatível para validar os tokens JWT.
- Não compartilhe sua chave secreta.
- Não envie o arquivo `.env` para o GitHub.
- O arquivo `.env.example` serve apenas como modelo.

## 4. Executar o servidor

Depois de instalar as dependências e configurar o `.env`, inicie:

```bash
npm start
```

O servidor será iniciado na porta **3000**, disponibilizando os serviços da API.

## 5. Acessar a documentação Swagger

Com o servidor em execução, acesse:

```text
http://localhost:3000/api-docs
```

O Swagger permite visualizar e testar os endpoints, consultar os parâmetros das requisições e verificar as respostas da API.

## 6. Endpoints disponíveis

O SistAut disponibiliza os seguintes serviços:

| Método HTTP | Endpoint | Descrição | Autenticação |
|---|---|---|---|
| POST | `/usuarios/signup` | Cadastro de usuário | Não |
| POST | `/usuarios/signin` | Login de usuário | Não |
| GET | `/tarefas` | Listar tarefas do usuário | Sim |
| POST | `/tarefas` | Criar tarefa | Sim |
| PUT | `/tarefas/:id` | Editar tarefa | Sim |
| DELETE | `/tarefas/:id` | Excluir tarefa | Sim |

As rotas de tarefas exigem autenticação por meio de um token JWT.

## 7. Funcionamento da autenticação JWT

O processo de autenticação acontece da seguinte forma:

1. O usuário realiza o cadastro pela rota `/usuarios/signup`.
2. Após o cadastro, realiza o login pela rota `/usuarios/signin`, enviando e-mail e senha.
3. O servidor verifica as credenciais.
4. Se forem válidas, o Express gera um token JWT.
5. O cliente utiliza esse token nas requisições às rotas protegidas.

O token deve ser enviado no cabeçalho HTTP:

```http
Authorization: Bearer SEU_TOKEN_JWT
```

O Passport realiza a validação do token antes de permitir o acesso aos serviços protegidos.

## 8. Armazenamento dos dados

O projeto utiliza arquivos JSON para armazenar os registros localmente.

- `dados/usuarios.json`: armazena os usuários cadastrados.
- `dados/tarefas.json`: armazena as tarefas criadas.

As operações de criação, edição, consulta e exclusão de tarefas são realizadas pelo servidor Express.

A aplicação também associa cada tarefa ao usuário autenticado, permitindo que cada usuário consulte e gerencie suas próprias tarefas.

Os dados permanecem armazenados nos arquivos mesmo após o encerramento e a reinicialização do servidor.

## 9. Comunicação com outras aplicações

O SistAut funciona como um servidor independente e permite que aplicações desenvolvidas em diferentes tecnologias consumam seus serviços.

A comunicação acontece por meio de requisições HTTP, utilizando JSON.

### Endereço local

```text
http://localhost:3000
```

### Acesso pela rede local

Para que outro computador acesse o servidor:

1. Descubra o endereço IP do computador que está executando o Express.
2. Verifique se a porta 3000 está liberada no firewall.
3. Utilize o IP do computador servidor nas requisições.

Exemplo:

```text
http://IP_DO_SERVIDOR:3000/api-docs
```

Os computadores precisam estar conectados à mesma rede ou possuir conectividade entre si.

### Como consumir os serviços

Para utilizar os serviços protegidos, outra aplicação deverá:

1. Acessar a rota `/usuarios/signin`.
2. Enviar e-mail e senha no formato JSON.
3. Receber o token JWT retornado pelo servidor.
4. Enviar o token no cabeçalho `Authorization: Bearer` nas próximas requisições.
5. Consumir os endpoints disponíveis conforme a documentação Swagger.

Esse processo permite que aplicações desenvolvidas em Laravel, SvelteKit ou outras tecnologias utilizem os serviços do SistAut.

## 10. Integração com o SvelteKit

Neste projeto, o SistAut funciona de maneira independente do SvelteKit.

A comunicação entre os dois projetos ocorre por meio de requisições HTTP, utilizando JSON e autenticação JWT.

```text
          USUÁRIO
             |
             v
          SVELTEKIT
          Porta 5173
             |
        HTTP + JSON
          JWT
             |
             v
           SISTAUT
           EXPRESS
          Porta 3000
             |
             v
    AUTENTICAÇÃO E TAREFAS
             |
             v
       ARQUIVOS JSON
```

O SvelteKit consome os serviços disponibilizados pelo Express, enquanto o SistAut permanece responsável pela autenticação e pelo gerenciamento das tarefas.

## 11. Comandos principais

| Comando | Função |
|---|---|
| `git clone` | Baixa o projeto |
| `npm install` | Instala as dependências |
| `npm start` | Inicia o servidor |
| `git pull` | Atualiza o projeto |

## Observações

- O SistAut deve permanecer em execução para que outras aplicações possam consumir seus serviços.
- A porta padrão do servidor é 3000.
- O arquivo `.env` deve ser configurado localmente.
- Os arquivos JSON de dados são armazenados localmente e não devem ser enviados ao GitHub.
- Consulte o Swagger para conhecer os endpoints, parâmetros e formatos das requisições.

## Repositório

GitHub: https://github.com/Kcallvs/servidor-express