// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {

    // 1. Lógica del Scroll
    const nav = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(78, 84, 200, 0.9)'; 
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.05)';
            nav.style.boxShadow = 'none';
        }
    });

    // 2. Lógica del Menú Responsive
    const navSlide = () => {
        const burger = document.querySelector('.burger');
        const navMenu = document.querySelector('.nav-links'); // Cambié el nombre para evitar conflictos
        const navLinks = document.querySelectorAll('.nav-links li');

        // Solo ejecutar si el burger existe en el DOM
        if (burger) {
            burger.addEventListener('click', () => {
                // Alternar Menú
                navMenu.classList.toggle('nav-active');

                // Animar Enlaces
                navLinks.forEach((link, index) => {
                    if (link.style.animation) {
                        link.style.animation = '';
                    } else {
                        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                    }
                });

                // Animación de la hamburguesa
                burger.classList.toggle('toggle');
            });
        }
    };

    navSlide();
});