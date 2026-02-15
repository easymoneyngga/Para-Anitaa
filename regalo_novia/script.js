function revelarElemento(contenedor) {
    const capa = contenedor.querySelector('.capa-negra');
    if (capa) capa.classList.add('revelado');
}

function revelarCamara(contenedor) {
    revelarElemento(contenedor);
    const canvas = document.querySelector('.canvas');
    canvas.style.filter = "brightness(2.5)";
    setTimeout(() => { canvas.style.filter = "brightness(1)"; }, 150);
}

function revelarNota() {
    document.getElementById('txt-1').classList.toggle('hidden');
    document.getElementById('txt-2').classList.toggle('hidden');
}

function cobrarBeso(elemento) {
    const capa = elemento.querySelector('.capa-negra');
    const texto = document.getElementById('mensaje-ticket');
    
    if (capa) capa.classList.add('revelado');
    
    texto.innerHTML = "por curiosa me debes un beso";
    texto.style.color = "#d63384";
    elemento.style.animation = "vibrar 0.3s ease";
}

// FUNCIONES DE INTERACCIÓN NUEVAS
function abrirCarta() {
    const contenedor = document.querySelector('.contenedor-carta');
    contenedor.classList.toggle('abierta');
}

function toggleMusica() {
    const musica = document.getElementById('miMusica');
    const disco = document.getElementById('disco');
    
    if (musica.paused) {
        musica.play();
        disco.classList.add('girar');
    } else {
        musica.pause();
        disco.classList.remove('girar');
    }
}