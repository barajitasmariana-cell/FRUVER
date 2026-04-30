document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       SELECTORES
    ========================= */
    const modal = document.querySelector(".auth");
    const btnOpen = document.querySelector(".btn-login");
    const close = document.querySelector(".close");

    const btnLogin = document.getElementById("btnLogin");
    const btnRegister = document.getElementById("btnRegister");

    const loginForm = document.querySelector(".login");
    const registerForm = document.querySelector(".register");
    const direccionForm = document.querySelector(".direccion");

    const loginSubmit = document.getElementById("loginSubmit");
    const registerSubmit = document.getElementById("registerSubmit");

    const volverBtn = document.getElementById("volverBtn");
    const finalizarBtn = document.getElementById("finalizarBtn");

    const municipio = document.getElementById("municipio");
    const promo = document.getElementById("promo");

    const opciones = document.querySelector(".auth-options");

    /* =========================
       MODAL
    ========================= */
    if (btnOpen && modal) {
        btnOpen.onclick = () => modal.style.display = "flex";
    }

    if (close && modal) {
        close.onclick = () => modal.style.display = "none";
    }

    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = "none";
    };

    /* =========================
       FUNCIONES
    ========================= */
    function ocultarTodo() {
        loginForm?.classList.add("hidden");
        registerForm?.classList.add("hidden");
        direccionForm?.classList.add("hidden");
    }

    function ocultarOpciones() {
        if (opciones) opciones.style.display = "none";
    }

    function mostrarOpciones() {
        if (opciones) opciones.style.display = "block";
    }

    /* =========================
       MOSTRAR LOGIN / REGISTER
    ========================= */
    if (btnLogin) {
        btnLogin.onclick = () => {
            ocultarTodo();
            ocultarOpciones();
            loginForm.classList.remove("hidden");
        };
    }

    if (btnRegister) {
        btnRegister.onclick = () => {
            ocultarTodo();
            ocultarOpciones();
            registerForm.classList.remove("hidden");
        };
    }

    /* =========================
       LOGIN → DIRECCIÓN
    ========================= */
    if (loginSubmit) {
        loginSubmit.onclick = () => {
            const pass = loginForm.querySelector("input[type='password']").value;

            if (pass.length < 8) {
                alert("La contraseña debe tener mínimo 8 caracteres");
                return;
            }

            ocultarTodo();
            direccionForm.classList.remove("hidden");
        };
    }

    /* =========================
       REGISTRO → DELIVERY
    ========================= */
    if (registerSubmit) {
        registerSubmit.onclick = () => {
            const pass = registerForm.querySelector("input[type='password']").value;

            if (pass.length < 8) {
                alert("La contraseña debe tener mínimo 8 caracteres");
                return;
            }

            window.location.href = "delivery.html";
        };
    }

    /* =========================
       VOLVER
    ========================= */
    if (volverBtn) {
        volverBtn.onclick = () => {
            ocultarTodo();
            mostrarOpciones();
            loginForm.classList.remove("hidden");
        };
    }

    /* =========================
       FINALIZAR COMPRA
    ========================= */
    if (finalizarBtn) {
        finalizarBtn.onclick = () => {
            window.location.href = "delivery.html";
        };
    }

    /* =========================
       PROMOCIÓN MUNICIPIO
    ========================= */
    if (municipio) {
        municipio.onchange = () => {
            if (municipio.value === "libano") {
                promo.textContent = "🚚 Entrega en máximo 30 minutos (PROMOCIÓN)";
                promo.style.color = "green";
            } else {
                promo.textContent = "Tiempo de entrega variable";
                promo.style.color = "gray";
            }
        };
    }

});

/* =========================
   ESTRELLAS (FUERA DEL DOMCONTENT)
========================= */
let rating = 0;

window.rate = function(num) {
    rating = num;

    document.querySelectorAll(".stars span").forEach((star, i) => {
        star.classList.toggle("active", i < num);
    });
};