// Array para armazenar os nomes dos amigos
let amigos = [];

// Função para adicionar amigo à lista
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();
    
    // Validação: verifica se o nome não está vazio
    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }
    
    // Validação: verifica se o nome já existe na lista
    if (amigos.includes(nome)) {
        alert('Este nome já foi adicionado!');
        input.value = '';
        return;
    }
    
    // Adiciona o nome ao array
    amigos.push(nome);
    
    // Limpa o campo de entrada
    input.value = '';
    
    // Atualiza a lista visual
    atualizarListaAmigos();
}

// Função para atualizar a lista visual dos amigos
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Função para sortear um amigo
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    // Validação: verifica se há amigos na lista
    if (amigos.length === 0) {
        alert('Adicione pelo menos um amigo antes de sortear!');
        return;
    }
    
    // Gera um índice aleatório
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Exibe o resultado
    resultado.innerHTML = `<li>🎉 O amigo sorteado é: ${amigoSorteado}! 🎉</li>`;
}

// Adiciona evento para permitir adicionar amigo pressionando Enter
document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});
