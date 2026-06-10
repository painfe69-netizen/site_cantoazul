// 1. CARREGAR CARRINHO DA MEMÓRIA
let cart = JSON.parse(localStorage.getItem('mercadoCantoAzul_cart')) || [];

function saveCart() {
    localStorage.setItem('mercadoCantoAzul_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (totalItems > 0) {
            badge.innerText = totalItems;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

const cartIconContainer = document.getElementById('cart-icon-container');
if (cartIconContainer) {
    cartIconContainer.addEventListener('click', () => {
        window.location.href = 'carrinho.html';
    });
}

// 2. ADICIONAR PRODUTOS NO CARRINHO
const addButtons = document.querySelectorAll('.add-btn:not(.disabled)');
addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const container = e.target.closest('.product-card') || e.target.closest('.product-info');
        let name = "Produto";
        let priceText = "R$ 0,00";

        if (container.classList.contains('product-card')) {
            name = container.querySelector('.product-name').innerText.trim();
            priceText = container.querySelector('.product-price').innerText;
        } else if (container.classList.contains('product-info')) {
            name = container.querySelector('h1').innerText.trim();
            priceText = container.querySelector('.large-price').innerText;
        }
        
        const price = parseFloat(priceText.replace('R$', '').replace(',', '.').trim());
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 }); 
        }

        saveCart();
        if (typeof renderCartPage === 'function') renderCartPage();
        
        const textoOriginal = button.innerHTML;
        button.innerHTML = '<i class="ph ph-check" style="font-size: 18px;"></i> Adicionado!';
        button.style.backgroundColor = "#4CAF50";
        button.style.color = "white";
        
        setTimeout(() => {
            button.innerHTML = textoOriginal;
            button.style.backgroundColor = "";
            button.style.color = "";
        }, 1000);
    });
});

// 3. TABELA MESTRA DE IMAGENS (SOLUÇÃO DEFINITIVA)
const mapaDeImagens = {
    'POLPA DE MARACUJÁ': "url('img/polpa_maracuja.png')",
    'AZEITE GALO 500ml': "url('img/azeite.png')",
    'LINGUIÇA CALABRESA': "url('img/linguica.png')",
    'RED BULL 250ml': "url('img/redbull.png')",
    'ARROZ TIO JOÃO': "url('img/arroz.png')",
    'CERVEJA CORONA 330ML': "url('img/corona.png')",
    'CAFÉ SANTA CLARA 250G': "url('img/cafe.png')",
    'SORVETE NAPOLITANO 1,5L': "url('img/sorvete.png')",
    'POLPA DE MORANGO': "url('img/polpa_morango.png')",
    'POLPA DE CAJÁ': "url('img/polpa_caja.png')",
    'POLPA DE TAMARINDO': "url('img/polpa_tamarindo.png')",
    'POLPA DE GOIABA': "url('img/polpa_goiaba.png')",
    'SALSICHA SADIA': "url('img/salsicha.png')",
    'LEITE DE COCO 200ml': "url('img/leite_coco.png')",
    'ATUM COQUEIRO': "url('img/atum.png')",
    'GRANOLA TRADICIONAL': "url('img/granola.png')",
    'MARGARINA QUALY': "url('img/margarina.png')",
    'LASANHA BOLONHESA': "url('img/lasanha.png')",
    'UVA VERDE MÍMO': "url('img/uva_verde.png')",
    'PIPOCA YOKI PREMIUM': "url('img/pipoca.png')",
    'ÁGUA MINERAL 500ml': "url('img/agua.png')"
};

// 4. RENDERIZAR CARRINHO DINÂMICO
function renderCartPage() {
    const tbody = document.querySelector('.cart-table tbody');
    if (!tbody) return; 

    tbody.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 30px; font-weight:normal;">Seu carrinho está vazio. Volte para a loja!</td></tr>';
        document.querySelector('.summary-line:nth-of-type(1) strong').innerText = 'R$ 0,00';
        document.querySelector('.summary-total span:nth-of-type(2)').innerText = 'R$ 0,00';
        return;
    }

    cart.forEach((item, index) => {
        const totalItem = item.price * item.quantity;
        subtotal += totalItem;

        // O código olha o nome do produto no carrinho e pega a foto direto da Tabela Mestra
        const imagemFundo = mapaDeImagens[item.name] || "none";

        const tr = document.createElement('tr');
        tr.classList.add('item-row');
        tr.innerHTML = `
            <td class="product-cell">
                <div class="cart-item-img" style="background-image: ${imagemFundo}; background-size: cover; background-position: center;"></div>
                <span>${item.name}</span>
            </td>
            <td>
                <div class="qty-controls">
                    <button class="qty-btn-small" onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn-small" onclick="changeQty(${index}, 1)">+</button>
                </div>
            </td>
            <td>R$ ${item.price.toFixed(2).replace('.', ',')}</td>
            <td>R$ ${totalItem.toFixed(2).replace('.', ',')}</td>
        `;
        tbody.appendChild(tr);
    });

    const frete = 5.00;
    const totalFinal = subtotal + frete;

    document.querySelector('.summary-line:nth-of-type(1) strong').innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.querySelector('.summary-total span:nth-of-type(2)').innerText = `R$ ${totalFinal.toFixed(2).replace('.', ',')}`;
}

window.changeQty = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    renderCartPage();
}

// 5. BANCO DE DADOS DA TELA DE PRODUTO
const produtosData = {
    'polpa_maracuja': { nome: 'POLPA DE MARACUJÁ', preco: 'R$ 16,99', img: "url('img/polpa_maracuja.png')" },
    'azeite': { nome: 'AZEITE GALO 500ml', preco: 'R$ 29,90', img: "url('img/azeite.png')" },
    'linguica': { nome: 'LINGUIÇA CALABRESA', preco: 'R$ 15,90', img: "url('img/linguica.png')" },
    'redbull': { nome: 'RED BULL 250ml', preco: 'R$ 8,99', img: "url('img/redbull.png')" },
    'arroz': { nome: 'ARROZ TIO JOÃO', preco: 'R$ 5,99', img: "url('img/arroz.png')" },
    'cerveja': { nome: 'CERVEJA CORONA 330ML', preco: 'R$ 6,79', img: "url('img/corona.png')" },
    'cafe': { nome: 'CAFÉ SANTA CLARA 250G', preco: 'R$ 14,90', img: "url('img/cafe.png')" },
    'sorvete': { nome: 'SORVETE NAPOLITANO 1,5L', preco: 'R$ 22,99', img: "url('img/sorvete.png')" }
};

function carregarDetalhes() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const titulo = document.querySelector('.product-info h1');
    const preco = document.querySelector('.large-price');
    const imgBox = document.querySelector('.large-image-box');

    if (id && produtosData[id] && titulo && preco && imgBox) {
        titulo.innerText = produtosData[id].nome;
        preco.innerText = produtosData[id].preco;
        imgBox.style.backgroundImage = produtosData[id].img;
        imgBox.style.backgroundSize = 'cover';
        imgBox.style.backgroundPosition = 'center';
        document.title = `${produtosData[id].nome} - Mercado Canto Azul`;
    }
}

// 6. NAVEGAÇÃO E CHECKOUT
const btnFinalizarCart = document.getElementById('btn-finalizar-cart');
if(btnFinalizarCart) {
    btnFinalizarCart.addEventListener('click', (e) => {
        e.preventDefault(); 
        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }
        window.location.href = 'identificacao.html';
    });
}

const btnCadastrar = document.getElementById('btn-cadastrar');
if(btnCadastrar) {
    btnCadastrar.addEventListener('click', (e) => {
        e.preventDefault(); 
        const inputs = document.querySelectorAll('.form-card input');
        let allFilled = true;

        inputs.forEach(input => {
            if(input.value.trim() === '') {
                allFilled = false;
                input.style.borderColor = '#ff4d4d'; 
            } else {
                input.style.borderColor = '#e5edf4';
            }
        });

        if(allFilled) {
            window.location.href = 'pagamento.html';
        } else {
            alert("Por favor, preencha todos os campos obrigatórios para prosseguir.");
        }
    });
}

function renderPagamentoPage() {
    const resumoValor = document.getElementById('resumo-valor');
    const resumoTotal = document.getElementById('resumo-total');
    const resumoParcela = document.getElementById('input-parcelas');

    if (resumoValor && resumoTotal) {
        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const frete = 5.00;
        const totalFinal = subtotal + frete;

        if (cart.length === 0) {
            window.location.href = 'index.html';
            return;
        }

        resumoValor.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        resumoTotal.innerText = `R$ ${totalFinal.toFixed(2).replace('.', ',')}`;
        if (resumoParcela) resumoParcela.value = `1x R$ ${totalFinal.toFixed(2).replace('.', ',')}`;
    }
}

const btnFinalizarPedido = document.getElementById('btn-finalizar-pedido');
if (btnFinalizarPedido) {
    btnFinalizarPedido.addEventListener('click', (e) => {
        e.preventDefault(); 
        const inputs = document.querySelectorAll('.form-card input:not([readonly])');
        let allFilled = true;

        inputs.forEach(input => {
            if(input.value.trim() === '') {
                allFilled = false;
                input.style.borderColor = '#ff4d4d'; 
            } else {
                input.style.borderColor = '#e5edf4';
            }
        });

        if(allFilled) {
            alert('Pedido realizado com sucesso! Obrigado por comprar no Mercado Canto Azul.');
            cart = [];
            saveCart();
            window.location.href = 'index.html';
        } else {
            alert('Por favor, preencha os dados do cartão para finalizar.');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    if (typeof renderCartPage === 'function') renderCartPage();
    if (typeof carregarDetalhes === 'function') carregarDetalhes();
    renderPagamentoPage();
});