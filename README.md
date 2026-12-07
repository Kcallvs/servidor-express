# SistAut — Servidor de Autenticação

Servidor desenvolvido com **Node.js e Express**, responsável pelos serviços de autenticação de usuários e gerenciamento de tarefas.

O SistAut funciona de forma independente e permite a comunicação com aplicações desenvolvidas em diferentes frameworks por meio de uma API REST que utiliza JSON.

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- JWT (JSON Web Token)
- Passport
- Swagger (documentação da API)

## Estrutura do projeto

```text
servidor-express/
├── api/
│   ├── tarefas.js
│   └── usuarios.js
├── config/
│   ├── middlewares.js
│   ├── passport.js
│   └── routes.js
├── docs/
│   └── swagger.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

## Pré-requisitos

Antes de iniciar, é necessário instalar:

- Node.js
- npm (instalado junto com o Node.js)
- Git

## 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/Kcallvs/servidor-express.git
```

Entre na pasta:

```bash
cd servidor-express
```

## 2. Instalar as dependências

Execute:

```bash
npm install
```

Esse comando instala as dependências necessárias para executar o servidor.

## 3. Configurar a autenticação

O projeto utiliza uma chave chamada `authSecret` para a autenticação.

É necessário criar um arquivo `.env` a partir do modelo `.env.example`.

### Linux

Execute:

```bash
cp .env.example .env
```

### Windows (PowerShell)

Execute:

```powershell
Copy-Item .env.example .env
```

Abra o arquivo `.env` em um editor de texto.

Seu conteúdo inicial será:

```javascript
module.exports = {
    authSecret: "COLOQUE_SUA_CHAVE_SECRETA_AQUI"
};
```

Substitua `COLOQUE_SUA_CHAVE_SECRETA_AQUI` por uma chave secreta própria.

**Importante:**
- Cada integrante deve configurar sua própria chave.
- Não compartilhe sua chave secreta.
- Não envie o arquivo `.env` para o GitHub.
- O arquivo `.env.example` serve apenas como modelo.

## 4. Executar o servidor

Depois de instalar as dependências e configurar o `.env`, inicie o servidor:

```bash
npm start
```

Se estiver tudo correto, aparecerá a mensagem:

```text
Back-End do SistAut Executando..
```

O servidor será iniciado na porta **3000**.

## 5. Acessar a documentação Swagger

Com o servidor em execução, abra o navegador e acesse:

```text
http://localhost:3000/api-docs
```

A documentação Swagger apresenta os serviços disponíveis e permite testar as requisições da API.

## 6. Comunicação com outras aplicações

O SistAut disponibiliza serviços por meio de uma API REST.

A comunicação utiliza JSON e permite que aplicações desenvolvidas em outros frameworks consumam seus serviços.

### Endereço local

```text
http://localhost:3000
```

### Acesso pela rede local

O servidor está configurado para aceitar conexões externas por meio do endereço `0.0.0.0`.

Para que outros computadores da mesma rede acessem o servidor:

1. Descubra o endereço IP do computador que está executando o SistAut.
2. Verifique se a porta 3000 está liberada no firewall.
3. Utilize o IP do computador servidor nas requisições.

Exemplo:

```text
http://IP_DO_SERVIDOR:3000/api-docs
```

Substitua `IP_DO_SERVIDOR` pelo endereço IP real do computador.

**Observação:** os computadores precisam estar conectados à mesma rede ou possuir conectividade entre si.

## 7. Integração com o SvelteKit

Neste projeto, o SistAut funciona como um servidor independente do SvelteKit.

A comunicação entre os dois projetos acontece por meio de requisições HTTP, utilizando JSON e autenticação com JWT.

Arquitetura:

```text
        USUÁRIO / OUTROS GRUPOS
                  |
                  v
             SVELTEKIT
              Porta 5173
                  |
             JSON + JWT
                  |
                  v
               SISTAUT
             EXPRESS
              Porta 3000
                  |
                  v
       AUTENTICAÇÃO E TAREFAS
```

O SvelteKit consome os serviços do SistAut e também disponibiliza sua própria API para outros grupos.

## 8. Comandos principais

| Comando | Função |
|---|---|
| `git clone` | Baixa o projeto |
| `npm install` | Instala as dependências |
| `npm start` | Inicia o servidor |
| `git pull` | Atualiza o projeto |

## Observações

- O SistAut deve permanecer em execução para que outras aplicações possam consumir seus serviços.
- A porta padrão do servidor é 3000.
- O arquivo `.env` deve ser criado localmente por cada integrante.
- Não é necessário enviar a pasta `node_modules` ao GitHub.
- Consulte o Swagger para conhecer os endpoints, parâmetros e formatos das requisições.

## Repositório

GitHub:

https://github.com/Kcallvs/servidor-express
