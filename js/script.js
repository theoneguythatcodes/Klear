document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('btn-accion');
    const mensaje = document.getElementById('mensaje');

    const frases = [
        '¡Hola! El proyecto Klear está vivo 🚀',
        'HTML, CSS y JavaScript listos para usar',
        'Edita este archivo y crea algo genial',
        '¡Sigue construyendo!'
    ];

    let indice = 0;

    boton.addEventListener('click', () => {
        mensaje.textContent = frases[indice];
        indice = (indice + 1) % frases.length;
    });
});