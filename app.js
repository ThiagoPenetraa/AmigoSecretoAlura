//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let nome = amigoInput.value;

    // Se o campo de nome estiver vazio, mostra um alerta.
    if (nome == '') {
        alert('Por favor, insira um nome.');
        return;
    }

    // Verifica se o nome já foi adicionado
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] == nome) {
            alert('Nome já adicionado!');
            return;
        }
    }

    // Adiciona o nome na lista de amigos
    amigos.push(nome);

    // Atualiza a lista de nomes na tela
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; // Limpa a lista para não repetir os nomes

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }

    // Limpa o campo de texto para digitar o próximo nome
    amigoInput.value = '';
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para realizar um sorteio!');
        return;
    }

    const indice1 = Math.floor(Math.random() * amigos.length);
    let indice2;

    // Garante que o segundo amigo sorteado não seja o mesmo que o primeiro
    do {
        indice2 = Math.floor(Math.random() * amigos.length);
    } while (indice1 === indice2);

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<p role="alert">${amigos[indice1]} tirou <strong>${amigos[indice2]}</strong>!</p>`;
}
