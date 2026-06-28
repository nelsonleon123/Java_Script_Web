console.log("Aplicación cargada correctamente");
const formulario = document.getElementById("formularioNotas");
const resultado = document.getElementById("resultado");
formulario.addEventListener("submit", function(evento) {evento.preventDefault();
const nombre = document.getElementById("nombre").value.trim();
const nota1 = Number(document.getElementById("nota1").value);
const nota2 = Number(document.getElementById("nota2").value);
const nota3 = Number(document.getElementById("nota3").value);
if (nombre === "") {
resultado.innerHTML = "<p>Debe ingresar el nombre del aprendiz.</p>";
return;
}
if (!validarNota(nota1) || !validarNota(nota2) || !validarNota(nota3)) {
resultado.innerHTML = "<p>Las notas deben estar entre 0 y 5.</p>";
return;
}
const promedio = calcularPromedio(nota1, nota2, nota3);
mostrarResultado(nombre, promedio);
});
function validarNota(nota) {
return nota >= 0 && nota <= 5;
}
function calcularPromedio(n1, n2, n3) {
return (n1 + n2 + n3) / 3;
}
function mostrarResultado(nombre, promedio) {
const estado = promedio >= 3 ? "Aprobado" : "No aprobado";
const clase = promedio >= 3 ? "aprobado" : "no-aprobado";
resultado.innerHTML = `
<h2>Resultado</h2>
<p>Aprendiz: ${nombre}</p>
<p>Promedio: ${promedio.toFixed(2)}</p>
<p class="${clase}">Estado: ${estado}</p>
`;
} 
const botonSaludar = document.getElementById("saludarsal");
botonSaludar.addEventListener("click", function() {
const nombre = document.getElementById("nombre").value.trim();
if (nombre === "") {
resultado.innerHTML = "<p>Por favor, ingresa tu nombre para recibir un saludo.</p>";
return;
}       
resultado.innerHTML = `<div class="saludo">
<h2>¡Hola, ${nombre}!
</h2>
<p>Bienvenido a la aplicación de cálculo de promedios.</p>
</div>`;
});