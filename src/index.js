const filmes=[
    {titulo:"Superman", diretor:"James Gunn", ano:2025, genero:"Ação/Comédia", avaliacao:"🌟10/10", img:"./src/superman.png"},
    {titulo:"The Batman", diretor:"Matt Reeves", ano:2022, genero:"Ação/Drama", avaliacao:"🌟9/10", img:"./src/batman.png"},
    {titulo:"Mulher Maravilha", diretor:"Patty Jenkins", ano:2017, genero:"Ação/Fantasia", avaliacao:"🌟8.5/10", img:"./src/galgadot.png"},
    {titulo:"Capitão América: O Soldado Invernal", diretor:"Anthony Russo e Joe Russo", ano:2014, genero:"Ação/Aventura", avaliacao:"🌟10/10", img:"./src/capitaoamerica.png"},
    {titulo:"Vingadores:Guerra Infinita", diretor:"Anthony Russo e Joe Russo", ano:2018, genero:"Ação/Ficção Científica", avaliacao:"🌟10/10", img:"./src/guerrainfinita.png"},
    {titulo:"Homem de Ferro", diretor:"Jon Frevau", ano:2008, genero:"Ação/Ficção Científica", avaliacao:"🌟10/10", img:"./src/homemdeferro.png"},
    {titulo:"Deadpool", diretor:"Tim Miller", ano:2022, genero:"Ação/Comédia", avaliacao:"🌟9/10", img:"./src/Deadpool2016.png"},
    {titulo:"Logan", diretor:"James Mangold", ano:2022, genero:"Ação/Drama", avaliacao:"🌟10/10", img:"./src/Logan_2017.png"},
    {titulo:"O Esquadrão Suicida", diretor:"James Gunn", ano:2021, genero:"Ação/Comédia", avaliacao:"🌟9/10", img:"./src/nhamnham.png"},
    {titulo:"Deadpool & Wolverine", diretor:"Shawn Levy", ano:2024, genero:"Ação/Comédia", avaliacao:"🌟9/10", img:"./src/maddona.png"},
];

const filtro = filmes.map(item=>{
    return`
    <div class="card">
        <div class="esquerda">
            <div class="titulo">${item.titulo}</div>
            <div class="fichatec">
                <p class="diretor">Diretor: ${item.diretor}</p>
                <p class="ano">Ano: ${item.ano}</p>
                <p class="genero">Gênero: ${item.genero}</p>
            </div>
            <div class="avaliacao">${item.avaliacao}</div>
        </div>
        <div class="direita">
            <img src="${item.img}" alt="sla">
        </div>
    </div>
    <script src="./src/index.js"></script>
    `
}).join("")
document.querySelector(".cards").innerHTML = filtro