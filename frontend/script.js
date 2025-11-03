
fetch('http://localhost:3000/api/produtos')
.then(res => res.json())
.then(produtos => {
    const grid = document.querySelector('.quadrado');
    grid.innerHTML = '';

    produtos.forEach(p => {
    const card = document.createElement('div');
    card.className = 'fone';
    card.innerHTML = `
        <img src="${p.imagem}" alt="${p.nome}">
        <h4>${p.nome}</h4>
        <p>${p.descricao}</p>
        <h3>Preço R$${p.preco.toFixed(2)}</h3>
        <button>Detalhes</button>
    `;
    grid.appendChild(card);
    });
})
.catch(() => console.log('Erro ao carregar produtos.'));


document.querySelector('.final button').addEventListener('click', () => {
const email = document.getElementById('email').value;
const msg = document.getElementById('mensagem');

if (!email) {
    msg.textContent = 'Digite um email.';
    return;
}

fetch('http://localhost:3000/api/inscricao', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email_inscrito: email })
})
    .then(res => res.json())
    .then(data => {
    msg.textContent = data.message;
    document.getElementById('email').value = '';
    })
    .catch(() => {
    msg.textContent = 'Erro ao enviar.';
    });
});
