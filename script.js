const containerPai = document.getElementById('grid-produtos');

const frutas = [
    { nome: 'Kiwi Fresco', descricao: 'Doce e levemente azedo.', preco: 'R$ 12,99 / kg', imagem: './IMAGENS/Kiwi.jpg', alt: 'Kiwi' },
    { nome: 'Laranja', descricao: 'Ideal para sucos naturais.', preco: 'R$ 5,49 / kg', imagem: './IMAGENS/Laranja.jpg', alt: 'Laranja' },
    { nome: 'Tangerina', descricao: 'Doce e muito suculenta.', preco: 'R$ 7,99 / kg', imagem: './IMAGENS/Tangerina.jpg', alt: 'Tangerina' },
    { nome: 'Abacaxi', descricao: 'Sabor tropical refrescante.', preco: 'R$ 6,50 / unidade', imagem: './IMAGENS/Abacaxi.jpg', alt: 'Abacaxi' }
];

frutas.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <article class="card">
            <img src="${item.imagem}" alt="${item.alt}">
            <div class="card-content">
                <h3>${item.nome}</h3>
                <p>${item.descricao}</p>
                <span class="preco">${item.preco}</span>
                <button>Comprar</button>
            </div>
        </article>
    `);
});
