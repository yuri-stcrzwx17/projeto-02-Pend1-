'use strict'
function criarImagem(urlImagem){
    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = urlImagem.url

    galeria.appendChild(img)
}

function carregarImagens(){
    const imagens = [
    {
        nome: 'itachi',
        url: './img/itachi.jpg'
    },

    {
        nome: 'fugaku',
        url: './img/fugaku.jpg'
    },

    {
        nome: 'indra',
        url: './img/indra.jpg'
    },

    {
        nome: 'izuna',
        url: './img/izuna.jpg'
    },

    {
        nome: 'madara',
        url: './img/madara.jpg'
    },

    {
        nome: 'obito',
        url: './img/obito.jpg'
    },

    {
        nome: 'sarada',
        url: './img/sarada.jpg'
    },

    {
        nome: 'sasuke',
        url: './img/sasuke.jpg'
    },

    {
        nome: 'shin',
        url: './img/shin.jpeg'
    },

    {
        nome: 'shisui',
        url: './img/shisui.jpg'
    }
        

    ]


   imagens.forEach(criarImagem)
}

carregarImagens()