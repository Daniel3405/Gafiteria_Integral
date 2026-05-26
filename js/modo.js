const toggle = document.getElementById('toggleModo');
const html = document.documentElement;

// Cargar modo guardado
const modo = localStorage.getItem('modo') || 'claro';
html.setAttribute('data-tema', modo);
actualizarBoton(modo);

// Cambiar modo
toggle.addEventListener('click', () => {
    const modoActual = html.getAttribute('data-tema');
    const nuevoModo = modoActual === 'claro' ? 'oscuro' : 'claro';
    
    html.setAttribute('data-tema', nuevoModo);
    localStorage.setItem('modo', nuevoModo);
    actualizarBoton(nuevoModo);
});

function actualizarBoton(modo) {
    toggle.textContent = modo === 'claro' ? '🌙' : '☀️';
}
