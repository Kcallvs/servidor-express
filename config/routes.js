// Organização e carregamento das rotas.

/**
 * @swagger
 * /usuarios/signup:
 *   post:
 *     summary: Cadastrar um novo usuário
 *     tags: [Usuários]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Usuario'
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 *       400:
 *         description: Dados incompletos
 *       409:
 *         description: E-mail já cadastrado
 *       500:
 *         description: Erro ao salvar o usuário
 */

/**
 * @swagger
 * /usuarios/signin:
 *   post:
 *     summary: Realizar login
 *     tags: [Usuários]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login realizado e token JWT retornado
 *       400:
 *         description: Dados incompletos
 *       401:
 *         description: Credenciais inválidas
 */

/**
 * @swagger
 * /tarefas:
 *   get:
 *     summary: Listar tarefas do usuário autenticado
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tarefas do usuário
 *       401:
 *         description: Não autenticado
 *
 *   post:
 *     summary: Criar uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tarefa'
 *     responses:
 *       201:
 *         description: Tarefa criada com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autenticado
 *       500:
 *         description: Erro ao salvar a tarefa
 */

/**
 * @swagger
 * /tarefas/{id}:
 *   put:
 *     summary: Editar uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador da tarefa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               descricao:
 *                 type: string
 *               prazo:
 *                 type: string
 *                 format: date
 *               prioridade:
 *                 type: string
 *                 enum: [baixa, media, alta]
 *               concluida:
 *                 type: boolean
 *               imagem:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Tarefa atualizada com sucesso
 *       400:
 *         description: Dados inválidos ou campo não permitido
 *       401:
 *         description: Não autenticado
 *       404:
 *         description: Tarefa não encontrada
 *       500:
 *         description: Erro ao atualizar a tarefa
 *
 *   delete:
 *     summary: Excluir uma tarefa
 *     tags: [Tarefas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador da tarefa
 *     responses:
 *       200:
 *         description: Tarefa excluída com sucesso
 *       401:
 *         description: Não autenticado
 *       404:
 *         description: Tarefa não encontrada
 *       500:
 *         description: Erro ao excluir a tarefa
 */

module.exports = app => {

    // Rotas de autenticação de usuários
    app.post('/usuarios/signin', app.api.usuarios.signin);
    app.post('/usuarios/signup', app.api.usuarios.signup);

    // Rotas de tarefas (protegidas por autenticação JWT)
    app.post('/tarefas',
        app.config.passport.authenticate(),
        app.api.tarefas.criar
    );

    app.get('/tarefas',
        app.config.passport.authenticate(),
        app.api.tarefas.listar
    );

    app.put('/tarefas/:id',
        app.config.passport.authenticate(),
        app.api.tarefas.editar
    );

    app.delete('/tarefas/:id',
        app.config.passport.authenticate(),
        app.api.tarefas.excluir
    );
};