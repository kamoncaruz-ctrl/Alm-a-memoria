let citas = JSON.parse(localStorage.getItem("citas")) || [];

function guardarCitas() {
  localStorage.setItem("citas", JSON.stringify(citas));
}
