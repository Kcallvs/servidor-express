// Operações de consulta, criação, edição e exclusão de tarefas

const fs = require('fs');
const path = require('path');

// Caminho do arquivo que armazena as tarefas
const arquivoTarefas = path.join(
    __dirname,
    '../dados/tarefas.json'
);

// Carrega as tarefas salvas
const carregarTarefas = () => {

    if (!fs.existsSync(arquivoTarefas)) {
        fs.mkdirSync(path.dirname(arquivoTarefas), {
            recursive: true
        });

        fs.writeFileSync(arquivoTarefas, '[]');
    }

    const dados = fs.readFileSync(arquivoTarefas, 'utf8');

    return JSON.parse(dados);
};

// Salva as tarefas no arquivo JSON
const salvarTarefas = tarefas => {

    const arquivoTemporario = arquivoTarefas + '.tmp';

    fs.writeFileSync(
        arquivoTemporario,
        JSON.stringify(tarefas, null, 4)
    );

    fs.renameSync(arquivoTemporario, arquivoTarefas);
};

module.exports = app => {

    // Armazenamento persistente das tarefas
    const tarefas = carregarTarefas();

    // Define o próximo identificador disponível
    let proximoId = tarefas.reduce(
        (maior, tarefa) =>
            Math.max(maior, Number(tarefa.id) || 0),
        0
    ) + 1;

    // Registra no terminal as respostas enviadas pela API
    const registrarResposta = (res, operacao) => {

        const respostaOriginal = res.json.bind(res);

        res.json = resposta => {

            console.log(`\n[${operacao}] Resposta enviada pela API:`);
            console.log(JSON.stringify(resposta, null, 4));

            return respostaOriginal(resposta);
        };
    };

    // CRIAR TAREFA
    const criar = (req, res) => {

        registrarResposta(res, "CRIAR TAREFA");

        const {
            titulo,
            descricao,
            prazo,
            prioridade,
            concluida,
            imagem
        } = req.body;

        if (typeof titulo !== "string" || titulo.trim().length < 3) {
            return res.status(400).json({
                msg_erro: "O título precisa ter pelo menos 3 caracteres."
            });
        }

        if (typeof (descricao ?? "") !== "string" ||
            (descricao ?? "").length > 500) {
            return res.status(400).json({
                msg_erro: "Descrição inválida."
            });
        }

        if (prazo !== undefined && typeof prazo !== "string") {
            return res.status(400).json({
                msg_erro: "Prazo inválido."
            });
        }

        if (prioridade !== undefined &&
            !["baixa", "media", "alta"].includes(prioridade)) {
            return res.status(400).json({
                msg_erro: "Prioridade inválida."
            });
        }

        if (concluida !== undefined && typeof concluida !== "boolean") {
            return res.status(400).json({
                msg_erro: "Conclusão inválida."
            });
        }

        if (imagem !== undefined && imagem !== null &&
            typeof imagem !== "string") {
            return res.status(400).json({
                msg_erro: "Imagem inválida."
            });
        }

        const novaTarefa = {
            id: String(proximoId),
            idusuario: req.user.idusuario,
            titulo: titulo.trim(),
            descricao: (descricao ?? "").trim(),
            prazo: prazo ?? "",
            prioridade: prioridade ?? "media",
            concluida: concluida ?? false,
            imagem: imagem ?? null
        };

        try {

            tarefas.push(novaTarefa);
            salvarTarefas(tarefas);

            proximoId++;

        } catch (erro) {

            tarefas.pop();

            console.error('[TAREFAS] Erro ao salvar:', erro.message);

            return res.status(500).json({
                msg_erro: "Erro ao salvar a tarefa."
            });
        }

        return res.status(201).json({
            msg: "Tarefa criada com sucesso!",
            res: novaTarefa
        });
    };

    // LISTAR TAREFAS
    const listar = (req, res) => {

        registrarResposta(res, "LISTAR TAREFAS");

        const minhasTarefas = tarefas.filter(
            tarefa => tarefa.idusuario === req.user.idusuario
        );

        return res.json({
            res: minhasTarefas
        });
    };

    // EDITAR TAREFA
    const editar = (req, res) => {

        registrarResposta(res, "EDITAR TAREFA");

        const { id } = req.params;

        const indice = tarefas.findIndex(
            tarefa =>
                tarefa.id === id &&
                tarefa.idusuario === req.user.idusuario
        );

        if (indice === -1) {
            return res.status(404).json({
                msg_erro: "Tarefa não encontrada."
            });
        }

        const campos = [
            "titulo",
            "descricao",
            "prazo",
            "prioridade",
            "concluida",
            "imagem"
        ];

        if (Object.keys(req.body).some(campo => !campos.includes(campo))) {
            return res.status(400).json({
                msg_erro: "Campo não permitido."
            });
        }

        const {
            titulo,
            descricao,
            prazo,
            prioridade,
            concluida,
            imagem
        } = req.body;

        if (titulo !== undefined &&
            (typeof titulo !== "string" || titulo.trim().length < 3)) {
            return res.status(400).json({
                msg_erro: "Título inválido."
            });
        }

        if (descricao !== undefined &&
            (typeof descricao !== "string" || descricao.length > 500)) {
            return res.status(400).json({
                msg_erro: "Descrição inválida."
            });
        }

        if (prazo !== undefined && typeof prazo !== "string") {
            return res.status(400).json({
                msg_erro: "Prazo inválido."
            });
        }

        if (prioridade !== undefined &&
            !["baixa", "media", "alta"].includes(prioridade)) {
            return res.status(400).json({
                msg_erro: "Prioridade inválida."
            });
        }

        if (concluida !== undefined && typeof concluida !== "boolean") {
            return res.status(400).json({
                msg_erro: "Conclusão inválida."
            });
        }

        if (imagem !== undefined && imagem !== null &&
            typeof imagem !== "string") {
            return res.status(400).json({
                msg_erro: "Imagem inválida."
            });
        }

        const tarefaAnterior = { ...tarefas[indice] };

        if (titulo !== undefined) tarefas[indice].titulo = titulo.trim();
        if (descricao !== undefined) tarefas[indice].descricao = descricao.trim();
        if (prazo !== undefined) tarefas[indice].prazo = prazo;
        if (prioridade !== undefined) tarefas[indice].prioridade = prioridade;
        if (concluida !== undefined) tarefas[indice].concluida = concluida;
        if (imagem !== undefined) tarefas[indice].imagem = imagem;

        try {

            salvarTarefas(tarefas);

        } catch (erro) {

            tarefas[indice] = tarefaAnterior;

            console.error('[TAREFAS] Erro ao salvar:', erro.message);

            return res.status(500).json({
                msg_erro: "Erro ao atualizar a tarefa."
            });
        }

        return res.json({
            msg: "Tarefa atualizada com sucesso!",
            res: tarefas[indice]
        });
    };

    // EXCLUIR TAREFA
    const excluir = (req, res) => {

        registrarResposta(res, "EXCLUIR TAREFA");

        const { id } = req.params;

        const indice = tarefas.findIndex(
            tarefa =>
                tarefa.id === id &&
                tarefa.idusuario === req.user.idusuario
        );

        if (indice === -1) {
            return res.status(404).json({
                msg_erro: "Tarefa não encontrada."
            });
        }

        const tarefaExcluida = tarefas.splice(indice, 1)[0];

        try {

            salvarTarefas(tarefas);

        } catch (erro) {

            tarefas.splice(indice, 0, tarefaExcluida);

            console.error('[TAREFAS] Erro ao excluir:', erro.message);

            return res.status(500).json({
                msg_erro: "Erro ao excluir a tarefa."
            });
        }

        return res.json({
            msg: "Tarefa excluída com sucesso!"
        });
    };

    return {
        criar,
        listar,
        editar,
        excluir
    };
};