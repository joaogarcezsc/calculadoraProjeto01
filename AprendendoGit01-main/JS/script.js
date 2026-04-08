const formularioCadastros = document.querySelector('form')
const containerCadastros = document.getElementById('lista-cadastros')

let listaDeCadastros = []

formularioCadastros.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const nomeDigitado = document.getElementById('nome').value
    const telefoneDigitado = document.getElementById('telefone').value
    const emailDigitado = document.getElementById('email').value

    const novaPessoa = {
        nome: nomeDigitado,
        telefone: telefoneDigitado,
        email: emailDigitado,
    }

    listaDeCadastros.push(novaPessoa)

    formularioCadastros.reset()

    exibirLista()
})

function exibirLista() {
    containerCadastros.innerHTML = ''

    listaDeCadastros.forEach((pessoa) => {
        const cartaoPessoa = `
            <div class="card-pessoa">
                <p><strong>Nome:</strong> ${pessoa.nome}</p>
                <p><strong>Telefone:</strong> ${pessoa.telefone}</p>
                <p><strong>Email:</strong> ${pessoa.email}</p>
            </div>
        `
        containerCadastros.innerHTML += cartaoPessoa
    })
}
