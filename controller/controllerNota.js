// importação da classe que gerencia as notas no MongoDB
const notas = require('../model/notaMongo.js')
// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
    contexto = {
        titulo_pagina: "Criação de Nota",
    }
    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_post = async function (req, res) {
    // obtem as informações do formulário
    var chave = req.body.chave
    var titulo = req.body.titulo
    var texto = req.body.texto
    var importancia = parseInt(req.body.importancia)

    // cria a nota nota
    await notas.cria(chave, titulo, texto, importancia);

    // redireciona para a página principal
    res.redirect('/');
}
// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = true
    //atualização no banco de dados
    await notas.atualiza(nota.chave, nota.titulo, nota.texto, nota.importancia, nota.lida)

    contexto = {
        titulo_pagina: "Consulta a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto)
}
// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    contexto = {
        titulo_pagina: "Altera a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
        lida: nota.lida
    }
    // renderiza o arquivo dentro da pasta view
    res.render('alteraNota', contexto)
}
// cria e já exporta a função que será responsável pela criação de nota
exports.altera_post = async function (req, res) {
    // obtem as informações do formulário
    var chave = req.body.chave
    var titulo = req.body.titulo
    var texto = req.body.texto
    var importancia = parseInt(req.body.importancia)
    var lida
    if (req.body.status === 'on')
        lida = true
    else
        lida = false
    // atualiza a nota com a chave e o status também
    await notas.atualiza(chave, titulo, texto, importancia, lida)
    // redireciona para a página principal
    res.redirect('/')
}
// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    await notas.deleta(chave);

    // redireciona para a página principal
    res.redirect('/');
}

exports.qtd = async function (req, res) {

    var qtd = await notas.qtd()


    contexto = {
        titulo_pagina: "Quantidade de notas",
        qtd: qtd,


    }
    res.render("qtd", contexto);

}
//cria e já exporta a função que será responsável pela alteração do status da nota para lida
exports.lida = async function (req, res) {
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = true

    //atualização no banco de dados
    await notas.atualiza(nota.chave, nota.titulo, nota.texto, nota.importancia, nota.lida)

    // redireciona para a página principal
    res.redirect('/')

}
//cria e já exporta a função que será responsável pela alteração do status da nota para não lida
exports.naolida = async function (req, res) {
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = false

    //atualização no banco de dados
await notas.atualiza(nota.chave, nota.titulo, nota.texto, nota.importancia, nota.lida)

    // redireciona para a página principal
    res.redirect('/')
}
exports.confirmacao = async function (req, res) {
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)

    contexto = {
        titulo_pagina: "Confirmação de Exclusão",
        chave: chave,
        titulo: nota.titulo,

    }

    res.render("confirmacao", contexto)
}

exports.teste = async function (req, res) {


    notas.cria("123", "Nota teste 1", "Texto teste 1", "1");
    notas.cria("456", "Nota teste 2", "Texto teste 2", "2");
    notas.cria("789", "Nota teste 3", "Texto teste 3", "3");
    notas.cria("321", "Nota teste 4", "Texto teste 4", "4");

    res.redirect('/')
}