const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario || usuario.perfil !== "paciente") {
  window.location.href = "login.html";
}
