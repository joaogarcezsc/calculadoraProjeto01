const formulario = document.querySelector(".form-container");

const exibicaoContainer = document.querySelector(".exibicao-container");
let arrayCadastros = [];

formulario.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const objCadastro = {
    nome: formulario.querySelector("#nome").value,
    numero: formulario.querySelector("#numero").value,
    email: formulario.querySelector("#email").value,
  };
  arrayCadastros.push(objCadastro);
  formulario.reset();

  arrayCadastros.forEach((item) => {
    console.log(item);
    const exibicao = document.createElement("div");
    exibicao.classList.add("exibicao");
    exibicao.innerHTML = `
    <h2>Nome: ${item.nome}</h2>
    <p>Número: ${item.nome}</p>
    <p>Email: ${item.numero}</p>
    `;
    exibicaoContainer.appendChild(exibicao);
  });
});
