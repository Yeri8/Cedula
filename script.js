// script.js actualizado — incluye rechazo de cédulas "triviales" (ej. 00000000000)
document.getElementById("validateBtn").addEventListener("click", validarCedula);
document.getElementById("clearBtn").addEventListener("click", limpiar);

function validarCedula() {
  const cedulaRaw = document.getElementById("cedulaInput").value.trim();
  const result = document.getElementById("result");

  // Quitar guiones y espacios automáticamente
  const cedula = cedulaRaw.replace(/[-\s]/g, "");

  // Validar longitud
  if (!/^\d{11}$/.test(cedula)) {
    result.textContent = "Formato inválido. La cédula debe tener 11 dígitos.";
    result.className = "incorrecto";
    return;
  }

  // Rechazar secuencias triviales (ej.: 00000000000, 11111111111, ...)
  if (isTrivial(cedula)) {
    result.textContent = "Número inválido: secuencia no válida (dígitos repetidos).";
    result.className = "incorrecto";
    return;
  }

  // Validar código de provincia
  const provincia = parseInt(cedula.substring(0, 3), 10);
  if (provincia < 1 || (provincia > 122 && provincia !== 402)) {
    result.textContent = "Los primeros tres dígitos no corresponden a una provincia válida.";
    result.className = "incorrecto";
    return;
  }

  // Aplicar algoritmo Módulo 10 (Luhn adaptado)
  const digitos = cedula.split("").map(Number);
  const verificador = digitos.pop();
  let suma = 0;

  for (let i = 0; i < digitos.length; i++) {
    let num = digitos[i];
    // según la convención usada: multiplicar en las posiciones impares por 2
    if (i % 2 !== 0) num *= 2;
    if (num > 9) num -= 9;
    suma += num;
  }

  const resultado = (10 - (suma % 10)) % 10;

  if (resultado === verificador) {
    result.textContent = "✅ CÉDULA ES CORRECTA";
    result.className = "correcto";
  } else {
    result.textContent = "❌ CÉDULA ES INCORRECTA";
    result.className = "incorrecto";
  }
}

function isTrivial(ced) {
  // devuelve true si todos los caracteres son el mismo dígito (ej: "00000000000")
  return /^(\d)\1{10}$/.test(ced);
}

function limpiar() {
  document.getElementById("cedulaInput").value = "";
  const result = document.getElementById("result");
  result.textContent = "";
  result.className = "";
}
