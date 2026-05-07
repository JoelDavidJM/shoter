// Generar estrellas
function createStar() {
    const starField = document.getElementById('starField');
    if (!starField) return;
    const starCount = 380;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1.2;
        const delay = Math.random() * 6;
        const driftDelay = Math.random() * 22;
        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = `${delay}s, ${driftDelay}s`;
        starField.appendChild(star);
    }
}

function animacionLetras() {
    const body = document.body;
    const letrasContainer = document.getElementById('letrasContainer');
    const letras = document.querySelectorAll('.letra');
    if (!letrasContainer || letras.length === 0) return;

    const origenes = [
        { dx: -220, dy: -70, rot: 32 }, { dx: 210, dy: -55, rot: -28 },
        { dx: -190, dy: 80, rot: 24 }, { dx: 200, dy: 65, rot: -32 },
        { dx: -160, dy: -90, rot: 38 }, { dx: 180, dy: 95, rot: -24 }
    ];
    letras.forEach((letra, i) => {
        let pos = origenes[i] || { dx: 0, dy: 0, rot: 0 };
        letra.style.setProperty('--dx', pos.dx + 'px');
        letra.style.setProperty('--dy', pos.dy + 'px');
        letra.style.transform = `translate(${pos.dx}px, ${pos.dy}px) scale(0.2) rotate(${pos.rot}deg)`;
        letra.style.opacity = '0';
    });
    setTimeout(() => { body.classList.add('azul'); }, 1700);
    setTimeout(() => {
        letrasContainer.classList.add('visible');
        letras.forEach((letra, idx) => { setTimeout(() => { letra.classList.add('centro'); }, idx * 210); });
        const ultimaLetraMs = (letras.length - 1) * 210;
        setTimeout(() => {
            letrasContainer.classList.add('explode');
            setTimeout(() => {
                letrasContainer.style.display = 'none';
                body.classList.remove('azul');
                body.classList.add('final');
            }, 980);
        }, ultimaLetraMs + 2800);
    }, 3200);
}

function observerScroll() {
    const elementosScroll = document.querySelectorAll('.animacion-scroll');
    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => { if (entrada.isIntersecting) entrada.target.classList.add('visible'); });
    }, { threshold: 0.2 });
    elementosScroll.forEach(el => observer.observe(el));
}

// Variables globales que se inicializarán cuando el DOM esté listo
let overlayForm, cuerpoWeb, bodyElement;

function mostrarFormulario() {
    if (overlayForm) {
        overlayForm.classList.add('active');
        bodyElement.classList.add('form-visible');
        // Limpiar mensajes previos
        const msgDiv = document.getElementById('mensajeFormRespuesta');
        if (msgDiv) msgDiv.innerHTML = '';

        const regNombre = document.getElementById('regNombre');
        const regEmail = document.getElementById('regEmail');
        const regPass = document.getElementById('regPass');

        if (regNombre) regNombre.value = '';
        if (regEmail) regEmail.value = '';
        if (regPass) regPass.value = '';
    }
}

function ocultarFormulario() {
    if (overlayForm) {
        overlayForm.classList.remove('active');
        bodyElement.classList.remove('form-visible');
    }
}

function manejarClickMenu(event) {
    event.preventDefault();
    mostrarFormulario();
}

// Inicialización de todo cuando el DOM carga
window.addEventListener('DOMContentLoaded', () => {
    // Inicializar elementos
    overlayForm = document.getElementById('formularioEmergente');
    cuerpoWeb = document.querySelector('.contenido-principal-web');
    bodyElement = document.body;

    // Estrellas y animaciones iniciales
    setTimeout(() => { createStar(); }, 200);
    animacionLetras();
    observerScroll();

    // Eventos de botones y menú
    const idsBotones = ['menu-inicio', 'menu-descargar', 'menu-contacto', 'btn-registro-nav', 'btn-descarga-central'];
    idsBotones.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', manejarClickMenu);
    });

    // Cerrar formulario
    const cerrarBtn = document.getElementById('cerrarFormBtn');
    if (cerrarBtn) cerrarBtn.addEventListener('click', ocultarFormulario);

    // Cerrar al hacer clic fuera del formulario
    if (overlayForm) {
        overlayForm.addEventListener('click', (e) => {
            if (e.target === overlayForm) ocultarFormulario();
        });
    }

    // Submit del formulario
    const formRapido = document.getElementById('formRegistroRapido');
    const respuestaDiv = document.getElementById('mensajeFormRespuesta');

    if (formRapido) {
        formRapido.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('regNombre').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPass').value.trim();

            if (!nombre || !email || !password) {
                if (respuestaDiv) respuestaDiv.innerHTML = '<div style="background:#ff4444; padding:8px; border-radius:40px; color:white;">❌ Completa todos los campos</div>';
                return;
            }
            if (password.length < 4) {
                if (respuestaDiv) respuestaDiv.innerHTML = '<div style="background:#ff4444; padding:8px; border-radius:40px; color:white;">🔐 La contraseña debe tener al menos 4 caracteres.</div>';
                return;
            }

            // Simular éxito
            if (respuestaDiv) respuestaDiv.innerHTML = '<div class="mensaje-exito">✅ ¡Registro exitoso! Redirigiendo a descarga...</div>';
            localStorage.setItem('usuarioRegistrado', 'true');
            localStorage.setItem('nombreUsuario', nombre);

            setTimeout(() => {
                ocultarFormulario();
                alert(`🎉 ¡Gracias ${nombre}! Tu juego DCoder comenzará a descargarse en breve.\nRevisa tu correo ${email} para el código de activación.`);
                if (respuestaDiv) respuestaDiv.innerHTML = '<div class="mensaje-exito">✨ Descarga iniciada. ¡Disfruta DCoder 2D!</div>';
            }, 1200);
        });
    }

    // Verificar visibilidad inicial de elementos con scroll
    document.querySelectorAll('.animacion-scroll').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) el.classList.add('visible');
    });
});