// Dados fixos
let peso = 70;      // em kg
let altura = 1.75;  // em metros

// Cálculo do IMC
let imc = peso / (altura * altura);

// Resultado
console.log("Peso: " + peso + " kg");
console.log("Altura: " + altura + " m");
console.log("IMC: " + imc.toFixed(2));

// Classificação
if (imc < 18.5) {
  console.log("Classificação: Abaixo do peso");
} else if (imc < 24.9) {
  console.log("Classificação: Peso normal");
} else if (imc < 29.9) {
  console.log("Classificação: Sobrepeso");
} else if (imc < 34.9) {
  console.log("Classificação: Obesidade grau 1");
} else if (imc < 39.9) {
  console.log("Classificação: Obesidade grau 2");
} else {
  console.log("Classificação: Obesidade grau 3");
}
