alert('boas vindas ao jogo do número secreto');
let numerosecreto = 4;
console.log(numerosecreto)
let chute = prompt('escolha um numero entre 1 e 10');

// se chute for igual ao número secreto
if (chute == numerosecreto) {
    alert(`isso ai! você descobriu o número secreto ${numerosecreto}`);
} else {
    alert('você errou :(')
}