const formulario = document.querySelector(".form-container");
let arrayCadastros = [];

formulario.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const objCadastro = {
    nome: formulario.querySelector("#nome").value,
    numero: formulario.querySelector("#numero").value,
    email: formulario.querySelector("#email").value,
  };
  arrayCadastros.push(objCadastro)
  formulario.reset();
});
