document.getElementById("calcular").addEventListener("click", () => {
  let notas = [];
  for (let i = 1; i <= 5; i++) {
    let valor = parseFloat(document.getElementById("nota" + i).value);
    if (isNaN(valor)) {
      alert("Por favor, ingrese todas las notas.");
      return;
    }
    notas.push(valor);
  }

  let suma = notas.reduce((a, b) => a + b, 0);
  let promedio = suma / notas.length;

  let resultado = document.getElementById("promedio");
  resultado.textContent = promedio.toFixed(2);

  // Colores dinámicos según resultado
  promedio >= 60
    ? (resultado.style.background = "#d4fcd7", resultado.style.color = "#27ae60")
    : (resultado.style.background = "#ffe0e0", resultado.style.color = "#c0392b");
});


document.getElementById("reiniciar").addEventListener("click", () => {
  // Limpiar inputs
  for (let i = 1; i <= 5; i++) {
    document.getElementById("nota" + i).value = "";
  }
  // Limpiar resultado
  let resultado = document.getElementById("promedio");
  resultado.textContent = "";
  resultado.style.background = "#f3f4f6";
  resultado.style.color = "#222";
});





document.getElementById("reiniciar").addEventListener("click", function() {
  // Limpiar inputs
  for (let i = 1; i <= 5; i++) {
    document.getElementById("nota" + i).value = "";
  }
  // Limpiar resultado
  let resultado = document.getElementById("promedio");
  resultado.textContent = "";
  resultado.style.background = "#f3f4f6";
  resultado.style.color = "#222";
});
