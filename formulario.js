window.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('container');
    const botonRegistro = document.getElementById('register');
    const botonInicioSesion = document.getElementById('login');

    if (botonRegistro && contenedor) {
        botonRegistro.addEventListener('click', () => {
            contenedor.classList.add("active");
        });
    }

    if (botonInicioSesion && contenedor) {
        botonInicioSesion.addEventListener('click', () => {
            contenedor.classList.remove("active");
        });
    }
});