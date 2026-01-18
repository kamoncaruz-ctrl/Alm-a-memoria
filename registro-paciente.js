document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("registroForm"); 

  form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const nombre = form.querySelector('input[name="nombre"]').value.trim();
    const correo = form.querySelector('input[name="correo"]').value.trim();
    const password = form.querySelector('input[name="password"]').value.trim();
    const fechaNacimiento = form.querySelector('input[name="fechaNacimiento"]').value;

    if (nombre && correo && password && fechaNacimiento) {
      alert("Registro exitoso! Redirigiendo a inicio de sesión...");
      window.location.href = "Login.html"; 
    } else {
      alert("Por favor completa todos los campos obligatorios.");
    }
  });
});
