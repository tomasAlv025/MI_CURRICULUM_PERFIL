
document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btnDescargar");

    // Crear un elemento para mostrar el mensaje
    const mensaje = document.createElement("p");
    mensaje.id = "mensajeDescarga";
    mensaje.textContent = "Descarga iniciada ✅";
    document.getElementById("descarga").appendChild(mensaje);

    boton.addEventListener("click", () => {
        // Ruta al archivo del CV
        const enlace = document.createElement("a");
        enlace.href = "../../tomas/cv_tomas_2025.pdf"; // 🔧 ← Cambia esta ruta si tu archivo está en otro lugar
        enlace.download = "CV_Tomas_Alvarez_Brito.pdf";
        enlace.click();

        // Mostrar mensaje animado
        mensaje.style.opacity = "1";

        // Ocultar mensaje después de 3 segundos
        setTimeout(() => {
            mensaje.style.opacity = "0";
        }, 3000);
    });
});

