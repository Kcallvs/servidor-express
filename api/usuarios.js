// Rotas de cadastro e login dos usuários.

const bcrypt = require('bcrypt-nodejs');
const jwt = require('jwt-simple');
const fs = require('fs');
const path = require('path');

const { authSecret } = require('../.env');

const ENTIDADE = "Usuário";

// Caminho do arquivo que armazena os usuários
const arquivoUsuarios = path.join(
    __dirname,
    '../dados/usuarios.json'
);

// Carrega os usuários salvos
const carregarUsuarios = () => {
    if (!fs.existsSync(arquivoUsuarios)) {
        fs.mkdirSync(path.dirname(arquivoUsuarios), {
            recursive: true
        });

        fs.writeFileSync(arquivoUsuarios, '[]');
    }

    const dados = fs.readFileSync(arquivoUsuarios, 'utf8');

    return JSON.parse(dados);
};

// Salva os usuários no arquivo JSON
const salvarUsuarios = usuarios => {
    const arquivoTemporario = arquivoUsuarios + '.tmp';

    fs.writeFileSync(
        arquivoTemporario,
        JSON.stringify(usuarios, null, 4)
    );

    fs.renameSync(arquivoTemporario, arquivoUsuarios);
};

module.exports = app => {

    // Armazenamento persistente dos usuários
    const usuarios = carregarUsuarios();

    // Registra no terminal as respostas enviadas pela API
    const registrarResposta = (res, operacao, ocultarToken = false) => {
        const respostaOriginal = res.json.bind(res);

        res.json = resposta => {
            const respostaLog = JSON.parse(JSON.stringify(resposta));

            // Oculta o token JWT no terminal
            if (ocultarToken && respostaLog.res?.token) {
                respostaLog.res.token = "[TOKEN OCULTO]";
            }

            console.log(`\n[${operacao}] Resposta enviada pela API:`);
            console.log(JSON.stringify(respostaLog, null, 4));

            return respostaOriginal(resposta);
        };
    };

    const obterHash = (senha, callback) => {
        bcrypt.genSalt(10, (err, salt) => {
            if (err) return callback(err);

            bcrypt.hash(senha, salt, null, (err, hash) => {
                if (err) return callback(err);

                callback(null, hash);
            });
        });
    };

    // CADASTRO
    const signup = (req, res) => {

        const ACAO = "Cadastro";

        console.log('[AUTH] Cadastro de usuário solicitado.');

        registrarResposta(res, "CADASTRO DE USUÁRIO");

        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                msg: "",
                msg_erro: "Dados incompletos.",
                num_erro: 1
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const emailExistente = usuarios.find(
            usuario => usuario.email === emailNormalizado
        );

        if (emailExistente) {
            return res.status(409).json({
                msg: "",
                msg_erro: "E-mail já cadastrado.",
                num_erro: 1
            });
        }

        obterHash(senha, (err, hash) => {
            if (err) {
                return res.status(500).json({
                    msg: "",
                    msg_erro: "Erro ao criptografar a senha.",
                    num_erro: 1
                });
            }

            const maiorId = usuarios.reduce(
                (maior, usuario) =>
                    Math.max(maior, Number(usuario.idusuario) || 0),
                0
            );

            const novoUsuario = {
                idusuario: String(maiorId + 1),
                nome,
                email: emailNormalizado,
                senha: hash
            };

            usuarios.push(novoUsuario);

            try {
                salvarUsuarios(usuarios);
            } catch (erro) {
                usuarios.pop();

                console.error('[AUTH] Erro ao salvar usuário:', erro.message);

                return res.status(500).json({
                    msg: "",
                    msg_erro: "Erro ao salvar o usuário.",
                    num_erro: 1
                });
            }

            console.log('[AUTH] Usuário cadastrado e salvo com sucesso.');

            return res.status(201).json({
                msg: ACAO + " do " + ENTIDADE + " realizado/a com SUCESSO!",
                msg_erro: "",
                num_erro: 0,
                res: {
                    idusuario: novoUsuario.idusuario,
                    nome: novoUsuario.nome,
                    email: novoUsuario.email
                }
            });
        });
    };

    // LOGIN
    const signin = (req, res) => {

        const ACAO = "Autenticação";

        console.log('[AUTH] Solicitação de login.');

        registrarResposta(res, "LOGIN", true);

        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                msg: "",
                msg_erro: "Dados incompletos.",
                num_erro: 1
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const user = usuarios.find(
            usuario => usuario.email === emailNormalizado
        );

        if (!user) {
            return res.status(401).json({
                msg: "",
                msg_erro: "Login ou senha incorretos!",
                num_erro: 1
            });
        }

        bcrypt.compare(senha, user.senha, (err, isMatch) => {

            if (err || !isMatch) {
                return res.status(401).json({
                    msg: "",
                    msg_erro: "Login ou senha incorretos!",
                    num_erro: 1
                });
            }

            const payload = {
                idusuario: user.idusuario
            };

            const token = jwt.encode(payload, authSecret);

            console.log('[AUTH] Login realizado com sucesso.');
            console.log('[JWT] Token gerado para o usuário:', user.idusuario);
            console.log('[JWT] Token:', token);

            return res.json({
                msg: ACAO + " do " + ENTIDADE + " realizado/a com SUCESSO!",
                msg_erro: "",
                num_erro: 0,
                res: {
                    idusuario: user.idusuario,
                    nome: user.nome,
                    email: user.email,
                    token
                }
            });
        });
    };

    return { signin, signup };
};