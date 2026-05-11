function enviarFormulario() {
  var nombre = document.getElementById("nombre").value.trim();
  var correo = document.getElementById("correo").value.trim();

  if (nombre === "" || correo === "") {
    alert("Por favor completá tu nombre y correo antes de enviar.");
    return;
  }

  document.getElementById("nombre-confirmacion").textContent = nombre;

  document.getElementById("formulario-box").style.display = "none";
  document.getElementById("formulario-gracias").style.display = "flex";
}