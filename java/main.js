console.log("ALMÉA cargado correctamente");
const btnRegistro = document.getElementById("btnRegistro");

if (btnRegistro) {
  btnRegistro.addEventListener("click", () => {
    window.location.href = "registro.html";
  });
}

const btnLogin = document.getElementById("btnLogin");

if (btnLogin) {
  btnLogin.addEventListener("click", () => {
    window.location.href = "Login.html"; 
  });
}
