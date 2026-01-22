// Inicializar animaciones de scroll
AOS.init({
    duration: 800,
    once: false,
    mirror: true
});

// Interacción suave con GSAP para el Hero
gsap.from(".hero-btns", {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.5,
    ease: "power4.out"
});

// Efecto de brillo al hacer clic en el botón final (Efecto WOW)
function showSparkle() {
    const btn = document.querySelector('.btn-final');
    
    gsap.to(btn, {
        scale: 0.95,
        duration: 0.1,
        onComplete: () => {
            gsap.to(btn, { scale: 1, duration: 0.1 });
            alert("Redirigiendo a tu nueva vida financiera... (Aquí iría tu link de WhatsApp)");
            // window.location.href = "https://wa.me/tu_numero";
        }
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = "1rem 2rem";
        nav.style.background = "rgba(10, 10, 10, 0.95)";
    } else {
        nav.style.padding = "2rem";
        nav.style.background = "rgba(10, 10, 10, 0.8)";
    }
});
