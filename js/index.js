//frases famosas da cultura pop

let frases = [
    "Luke eu sou seu pai! - Star Wars",
    "Não Sei, só sei que foi assim - O Auto Da Compadecida",
    "Eu voltarei - O Exterminador do Futuro",
    "Vingadores, Avante. - Vingadores Ultimato",
    "Dobby não tem mestre, Dobby é um elfo livre. - Harry Potter",
    "Eu sou a velocidade - The Flash",
    "Um ninja deve ver através da decepção - Kakashi (Naruto)",
    "Eu sou o melhor - Cristiano Ronaldo"
]

let cliques = 0; //contador de frases geradas

function gerarFrases(){
    //sorteia um numero entre o e a quantidade de frases
    let indice = Math.floor(Math.random() * frases.length);

    let fraseEscolhida = frases[indice]; //pega a frase

    cliques = cliques+1; //aumenta 1 no contador a cada clique

    document.getElementById("frase").innerText = 
    fraseEscolhida;

    document.getElementById("contador").innerText = "Frases geradas: "+cliques;
}


