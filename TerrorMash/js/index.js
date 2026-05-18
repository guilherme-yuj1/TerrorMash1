//Lista de redes sociais com nome e imagem local
const viloes=[
    { nome: "Freira", imagem: "./img/freira-1.jpg"},
    { nome: "Ghostface", imagem: "./img/ghostface-1.jpg"},
    { nome: "Jason", imagem: "./img/Jason-1.jpg"},
    { nome: "Michael Myers", imagem: "./img/michael-1.jpg"},
    { nome: "Pennywise", imagem: "./img/pennywise-1.jpg"},
    { nome: "Arte, o Palhaço", imagem: "./img/terrifier-1.jpg"},
    { nome: "Freddy Krueger", imagem: "./img/freddy-1.jpg"},
    { nome: "Billy", imagem: "./img/billy-1.jpg"},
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

let segundos = 3;
avisoProx.textContent = 'Próxima dupla em ${segundos}s...';

const contagem = setInterval(() => {
	segundos--;
	if(segundos > 0){
		avisoProx.textContent = 'Próxima dupla em ${segundos}...'
	}else{
		clearInterval(contagem);
		sortearPar();
	}
}, 1000);

function mostrarResultado(){
	const totalVotos = votos.reduce((soma, v) => soma + v, 0)

	barras.innerHTML = ""; //limpa as barras anteriores

	personagensTerror.forEach((personagem, i) => {
		const percentual = totalVotos > 0 ? (votos[i] / totalVotos

		const item = document.createElement("div");
		item.classList.add("barra-item");

		item.innerHTML = '
			<span class="nome>${personagem.nome}</span>
			<div class="barra-fundo">
				<div class="barra-preenchida" style="width: ${percentual}%"></div>
		';
        barras.appendChild(item)
	});
    resultado.style.display = "block";
}
sortearPar;