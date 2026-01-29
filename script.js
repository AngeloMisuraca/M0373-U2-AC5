const imagen = document.getElementById('img');

const Rojo = document.querySelector('.rojo');

let clickIzquierdo = 0;

imagen.addEventListener('click', () => {
    clickIzquierdo++;
    Rojo.innerHTML = clickIzquierdo;
});

const azul = document.querySelector('.azul');

let clickDerecho = 0;

imagen.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    clickDerecho++;
    azul.innerHTML = clickDerecho;
});

const verde = document.querySelector('.verde');

let hover = 0;

imagen.addEventListener('mouseover', () => {
    hover++;
    verde.innerHTML = hover;
});

const naranja = document.querySelector('.naranja');

let teclado = 0;

window.addEventListener('keydown', () => {
    teclado++;
    naranja.innerHTML = teclado;
});

const amarillo = document.querySelector('.amarillo');

window.addEventListener('keydown', () => {
    let ultimaLetra = event.key;
    amarillo.innerHTML = ultimaLetra;
});

const morado = document.querySelector('.morado');

let letraG;
let contadorG = 0;

window.addEventListener('keydown', () => {

    letraG = event.key;

    if (letraG == "G" || letraG == "g") {
        contadorG++;
        morado.innerHTML = contadorG;
    }
    
});

const btn = document.querySelector('#btn')

const lista = document.querySelector('#lista')

let contador = 1;

btn.addEventListener('click', () => {
    let nuevaLista = document.createElement('Li');

    nuevaLista.innerHTML = `Este es el elemento ${contador} de la lista`;

    nuevaLista.classList.add("elemento")

    nuevaLista.id = `elemento ${contador}`;

    lista.appendChild(nuevaLista)
    contador++;
});


