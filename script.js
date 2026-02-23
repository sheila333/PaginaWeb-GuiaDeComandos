function mostrarSeccion(id, boton) {

    const cmd = document.getElementById("cmd");
    const ps = document.getElementById("powershell");

    const seccion = document.getElementById(id);
    const flecha = boton.querySelector(".flecha-principal");

    // Si ya está visible → cerrar
    if (!seccion.classList.contains("oculto")) {
        seccion.classList.add("oculto");
        flecha.classList.remove("rotar");
        return;
    }

    // Cerrar ambas
    cmd.classList.add("oculto");
    ps.classList.add("oculto");

    // Quitar rotación a todas las flechas
    document.querySelectorAll(".flecha-principal")
        .forEach(f => f.classList.remove("rotar"));

    // Abrir seleccionada
    seccion.classList.remove("oculto");
    flecha.classList.add("rotar");
}

function toggleCategoria(boton) {
    const contenido = boton.nextElementSibling;

    if (contenido.style.display === "block") {
        contenido.style.display = "none";
    } else {
        contenido.style.display = "block";
    }
}