const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario || usuario.perfil !== "nutriologo") {
  window.location.href = "login.html";
}
