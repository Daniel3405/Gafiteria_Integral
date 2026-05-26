const menuBtn = document.getElementById('menuh');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

function toggleMenu() {
    navMenu.classList.toggle('active');
}

function cerrarMenu() {
    navMenu.classList.remove('active');
}

menuBtn.addEventListener('click', toggleMenu);

navLinks.forEach(link => {
    link.addEventListener('click', cerrarMenu);
});