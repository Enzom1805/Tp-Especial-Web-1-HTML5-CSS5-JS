'use strict'
function verificarCaptcha(event) {
  event.preventDefault();

  var nombre = document.getElementById("nombre").value;
  var email = document.getElementById("email").value;
  var captchaInput = document.getElementById("captchaInput").value;


  var captchaText = document.getElementById("captchaText").textContent;
  if (captchaInput !== captchaText) {
    showError("El captcha ingresado es incorrecto");
    return false;
  }

 
  document.getElementById("formContainer").classList.add("contresult");
  document.getElementById("resultadoContainer").classList.remove("contresult");
  document.getElementById("resultNombre").textContent = "Nombre: " + nombre;
  document.getElementById("resultEmail").textContent = "Correo Electrónico: " + email;

 
  refreshCaptcha();


  return false;
}

function showError(errorMessage) {
  var errorContainer = document.getElementById("errorContainer");
  errorContainer.textContent = errorMessage;
  errorContainer.classList.remove("contresult");
}

function refreshCaptcha() {
  var chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var captchaLength = 6;
  var captcha = '';

  for (var i = 0; i < captchaLength; i++) {
    var randomChar = chars[Math.floor(Math.random() * chars.length)];
    captcha += randomChar;
  }

  document.getElementById('captchaText').textContent = captcha;
}

window.onload = refreshCaptcha;