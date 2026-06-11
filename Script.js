function classificar_numero(numero) {
  if (numero > 0) return "Positivo";
  else if (numero < 0) return "Negativo";
  else return "Zero";
}

function par_ou_impar(numero) {
  if (numero % 2 === 0) return "Par";
  else return "Impar";
}

function calcular_media(a, b) {
  return (a + b) / 2;
}

function testar1() {
  var v = document.getElementById("ex1-input").value;
  if (v === "") {
    document.getElementById("ex1-result").innerHTML = "";
    return;
  }
  var n = Number(v);
  var res = classificar_numero(n);
  var cls = res === "Positivo" ? "tag-pos" : res === "Negativo" ? "tag-neg" : "tag-zero";
  document.getElementById("ex1-result").innerHTML =
    'classificar_numero(' + n + ') &rarr; <span class="tag ' + cls + '">' + res + '</span>';
}

function testar2() {
  var v = document.getElementById("ex2-input").value;
  if (v === "") {
    document.getElementById("ex2-result").innerHTML = "";
    return;
  }
  var n = parseInt(v);
  var res = par_ou_impar(n);
  var cls = res === "Par" ? "tag-par" : "tag-imp";
  document.getElementById("ex2-result").innerHTML =
    'par_ou_impar(' + n + ') &rarr; <span class="tag ' + cls + '">' + res + '</span>';
}

function testar3() {
  var a = document.getElementById("ex3-a").value;
  var b = document.getElementById("ex3-b").value;
  if (a === "" || b === "") {
    document.getElementById("ex3-result").innerHTML = "";
    return;
  }
  var res = calcular_media(Number(a), Number(b));
  var exibir = Number.isInteger(res) ? res : res.toFixed(2);
  document.getElementById("ex3-result").innerHTML =
    'calcular_media(' + a + ', ' + b + ') &rarr; <span class="tag tag-med">' + exibir + '</span>';
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("ex1-input").addEventListener("keydown", function (e) { if (e.key === "Enter") testar1(); });
  document.getElementById("ex2-input").addEventListener("keydown", function (e) { if (e.key === "Enter") testar2(); });
  document.getElementById("ex3-b").addEventListener("keydown",    function (e) { if (e.key === "Enter") testar3(); });
});