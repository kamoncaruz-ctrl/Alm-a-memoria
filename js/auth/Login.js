
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = loginForm.correo.value.trim();
  const usuario = usuarios.find(u => u.email === email);

  if (usuario) {
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    window.location.href = `${usuario.perfil}.html`;
  } else {
    alert("Usuario no encontrado");
  }
});
