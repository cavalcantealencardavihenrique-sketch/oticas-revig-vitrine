// Dados dos Produtos
const produtos = [
    {
        id: 1,
        nome: 'Óculos Ray-Ban Aviador',
        descricao: 'Clássico e elegante',
        preco: 320.00,
        categoria: 'sol',
        imagem: 'https://via.placeholder.com/250x250?text=Ray-Ban+Aviador'
    },
    {
        id: 2,
        nome: 'Óculos Infantil Azul',
        descricao: 'Confortável para crianças',
        preco: 150.00,
        categoria: 'infantil',
        imagem: 'https://via.placeholder.com/250x250?text=Infantil+Azul'
    },
    {
        id: 3,
        nome: 'Óculos de Grau Modern',
        descricao: 'Design moderno e sofisticado',
        preco: 280.00,
        categoria: 'grau',
        imagem: 'https://via.placeholder.com/250x250?text=Grau+Modern'
    },
    {
        id: 4,
        nome: 'Óculos de Sol Polarizado',
        descricao: 'Proteção UV completa',
        preco: 450.00,
        categoria: 'sol',
        imagem: 'https://via.placeholder.com/250x250?text=Polarizado'
    },
    {
        id: 5,
        nome: 'Óculos Infantil Rosa',
        descricao: 'Seguro e divertido',
        preco: 140.00,
        categoria: 'infantil',
        imagem: 'https://via.placeholder.com/250x250?text=Infantil+Rosa'
    },
    {
        id: 6,
        nome: 'Óculos de Grau Feminino',
        descricao: 'Elegância e conforto',
        preco: 350.00,
        categoria: 'grau',
        imagem: 'https://via.placeholder.com/250x250?text=Grau+Feminino'
    },
    {
        id: 7,
        nome: 'Óculos Cat Eye Preto',
        descricao: 'Estilo retrô moderno',
        preco: 280.00,
        categoria: 'sol',
        imagem: 'https://via.placeholder.com/250x250?text=Cat+Eye'
    },
    {
        id: 8,
        nome: 'Óculos Esportivo',
        descricao: 'Para suas aventuras',
        preco: 420.00,
        categoria: 'sol',
        imagem: 'https://via.placeholder.com/250x250?text=Esportivo'
    }
];

let carrinho = [];
let filtroAtual = 'todos';

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos('todos');
    configurarEventos();
});

// Configurar Eventos
function configurarEventos() {
    // Botões de Filtro
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('ativo'));
            e.target.classList.add('ativo');
            filtroAtual = e.target.dataset.filtro;
            renderizarProdutos(filtroAtual);
        });
    });

    // Ícone do Carrinho
    document.querySelector('.cart-icon').addEventListener('click', abrirCarrinho);

    // Botão de Fechar Modal
    document.querySelector('.close').addEventListener('click', fecharCarrinho);

    // Botão Explorar Produtos
    document.querySelector('.btn-hero').addEventListener('click', () => {
        document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
    });

    // Formulário de Contato
    document.getElementById('formulario-contato').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado! Sua mensagem foi enviada com sucesso.');
        e.target.reset();
    });
}

// Renderizar Produtos
function renderizarProdutos(filtro) {
    const grid = document.getElementById('produtos-grid');
    grid.innerHTML = '';

    let produtosFiltrados = produtos;
    if (filtro !== 'todos') {
        produtosFiltrados = produtos.filter(p => p.categoria === filtro);
    }

    produtosFiltrados.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-imagem">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="card-info">
                <h3 class="card-nome">${produto.nome}</h3>
                <p class="card-descricao">${produto.descricao}</p>
                <p class="card-preco">R$ ${produto.preco.toFixed(2)}</p>
                <button class="card-botao" onclick="adicionarAoCarrinho(${produto.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Adicionar ao Carrinho
function adicionarAoCarrinho(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    const itemExistente = carrinho.find(item => item.id === produtoId);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();
    
    // Efeito visual
    const btn = event.target;
    btn.textContent = 'Adicionado!';
    setTimeout(() => {
        btn.textContent = 'Adicionar ao Carrinho';
    }, 1500);
}

// Atualizar Carrinho
function atualizarCarrinho() {
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    document.querySelector('.cart-count').textContent = carrinho.length;
    document.getElementById('total-carrinho').textContent = total.toFixed(2);
}

// Abrir Carrinho
function abrirCarrinho() {
    const modal = document.getElementById('modal-carrinho');
    const carrinhoItems = document.getElementById('carrinho-items');

    carrinhoItems.innerHTML = '';

    if (carrinho.length === 0) {
        carrinhoItems.innerHTML = '<p style="text-align: center; padding: 20px;">Seu carrinho está vazio</p>';
    } else {
        carrinho.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'carrinho-item';
            itemDiv.innerHTML = `
                <div>
                    <strong>${item.nome}</strong><br>
                    Quantidade: ${item.quantidade} x R$ ${item.preco.toFixed(2)}
                </div>
                <button onclick="removerDoCarrinho(${index})" style="background-color: #d4af37; border: none; padding: 8px 12px; cursor: pointer; border-radius: 3px;">
                    Remover
                </button>
            `;
            carrinhoItems.appendChild(itemDiv);
        });
    }

    modal.style.display = 'block';
}

// Fechar Carrinho
function fecharCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'none';
}

// Remover do Carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
    abrirCarrinho();
}

// Fechar modal ao clicar fora dele
window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal-carrinho');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});