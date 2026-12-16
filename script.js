let compteur = 0;
const number = document.getElementById('number');
const btnPlus = document.getElementById("ww");
function afficher() {
  number.textContent = compteur;
}
btnPlus.addEventListener("click", function () {
  compteur = compteur + 1;
  tester();
  afficher();

});
const btnMoins = document.getElementById("hh");
btnMoins.addEventListener("click", function () {
  compteur = compteur - 1;
  tester();
  afficher();
});
const btnRest = document.getElementById("reset");
btnRest.addEventListener("click", function () {
  compteur = 0;
  tester();
  afficher();
});


function tester() {

  if (compteur < 0) {
  number.style.color = "red";
}else{
  number.style.color = "green";
}
}