const botonesRol = document.querySelectorAll(".rol-btn");

botonesRol.forEach(boton => {
  boton.addEventListener("click", () => {
    const rolSeleccionado = boton.dataset.rol;

    // Redirección según rol
    if (rolSeleccionado === "paciente") {
      window.location.href = "registro-paciente.html";
    }

    if (rolSeleccionado === "nutriologo") {
      window.location.href = "registro-nutriologo.html";
    }

    if (rolSeleccionado === "entrenador") {
      window.location.href = "registro-entrenador.html";
    }
  });
});

