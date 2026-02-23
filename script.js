function mostrarSeccion(id) {

    document.getElementById("cmd").classList.add("oculto");
    document.getElementById("powershell").classList.add("oculto");

    document.getElementById(id).classList.remove("oculto");
}

function toggleCategoria(boton) {
    const contenido = boton.nextElementSibling;

    if (contenido.style.display === "block") {
        contenido.style.display = "none";
    } else {
        contenido.style.display = "block";
    }
}