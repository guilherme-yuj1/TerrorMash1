//Lista de redes sociais com nome e imagem local
const viloes[
    { nome: "Anakin", imagem: "./img/anakin-1.jpg"},
    { nome: "Coringa", imagem: "./img/coringa-1.jpg"},
    { nome: "Lobo Mau", imagem: "./img/death-1.jpg"},
    { nome: "Megatron", imagem: "./img/megatron-1.jpg"},
    { nome: "Tai Lung", imagem: "./img/tai-lung-1.jpg"},
    { nome: "Thanos", imagem: "./img/thanos-1.jpg"},
    { nome: "Ultron", imagem: "./img/ultron-1.jpg"},
    { nome: "Venom", imagem: "./img/venom-1.jpg"},
]

//Começa todos os votos zerados
const votos = new Array(viloes.length).fill(0)

cartao1.queryselector("p").textcontent = personagensterror[indice1].nome;
cartao2.queryselector("p").textcontent = personagensterror[indice2].nome;

resultado.style.display = "none";

cartao1.style.pointerEvents = "auto";
cartao2.style.pointerEvents = "auto";

function votar(indiceVencedor){
    votos[indiceVencedor]
}