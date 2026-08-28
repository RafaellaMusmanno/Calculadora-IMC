document.getElementById("calcular").addEventListener("click", calcularIMC);

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        calcularIMC();
    }
});

function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();

if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome)) {
    alert("O nome deve conter apenas letras!");
    return;
}
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    if (!nome || !peso || !altura) {
        alert("Preencha todos os campos!");
        return;
    }

    let imc = (peso / (altura * altura)).toFixed(2);

    let classificacao;
    let classe;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classe = "abaixo";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        classe = "normal";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        classe = "sobrepeso";

    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        classe = "obesidade";

    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        classe = "obesidade";

    } else {
        classificacao = "Obesidade grau III";
        classe = "obesidade";
    }

    let resultado = document.getElementById("resultado");

    resultado.className = classe;
    resultado.style.display = "block";

resultado.innerHTML =
    "Olá, " + nome + "!<br>" +
    "<span class='valor-imc'>IMC: " + imc + "</span><br>" +
    "<span class='classificacao'>" + classificacao + "</span>";

document.getElementById("limpar").addEventListener("click", function() {
    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    let resultado = document.getElementById("resultado");

    resultado.style.display = "none";
    resultado.textContent = "";
})}