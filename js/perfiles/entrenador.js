const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario || usuario.perfil !== "entrenador") {
  window.location.href = "login.html";
}
