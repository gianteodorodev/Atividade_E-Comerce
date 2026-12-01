// Elementos do DOM
const vitrine = document.getElementById('vitrine');
const contadorProdutos = document.getElementById('contador-produtos');
const campoBusca = document.getElementById('campo-busca');
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const contadorCarrinhoEl = document.getElementById('contador-carrinho');

// Estado da aplicação
let todosProdutos = [];
let categoriaSelecionada = 'Todos';
let termoBusca = '';
let itensNoCarrinho = 0;

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

// 1. Carrega os dados do JSON
async function carregarProdutos() {
  try {
    const resposta = await fetch('produtos.json');

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    todosProdutos = await resposta.json();
    aplicarFiltros(); // Renderiza a lista inicial completa

  } catch (erro) {
    console.error('Falha ao carregar o catálogo:', erro);
    contadorProdutos.textContent = 'Erro ao carregar';
    
    vitrine.innerHTML = `
      <div class="mensagem-erro">
        <h2>Ops! Não foi possível carregar os produtos no momento.</h2>
        <p>Verifique se o arquivo <strong>jogos.json</strong> está na mesma pasta e se você está rodando via Live Server.</p>
      </div>
    `;
  }
}

// 2. Combina o Filtro de Categoria e a Busca em Tempo Real usando .filter()
function aplicarFiltros() {
  const produtosFiltrados = todosProdutos.filter(produto => {
    // Verifica se bate com a categoria selecionada
    const bateCategoria = 
      categoriaSelecionada === 'Todos' || 
      produto.categoria === categoriaSelecionada;

    // Verifica se o nome contém o texto digitado (ignorando maiúsculas/minúsculas)
    const bateBusca = produto.nome
      .toLowerCase()
      .includes(termoBusca.toLowerCase().trim());

    return bateCategoria && bateBusca;
  });

  renderizarVitrine(produtosFiltrados);
}

// 3. Renderiza os cards na tela
function renderizarVitrine(listaProdutos) {
  vitrine.innerHTML = '';
  contadorProdutos.textContent = `${listaProdutos.length} produto(s) encontrado(s)`;

  // Caso a busca ou filtro não retorne nenhum item
  if (listaProdutos.length === 0) {
    vitrine.innerHTML = `
      <div class="sem-resultados">
        <p>Nenhum produto encontrado para os filtros selecionados.</p>
      </div>
    `;
    return;
  }

  listaProdutos.forEach(produto => {
    const card = document.createElement('article');
    card.classList.add('card');

    if (!produto.emEstoque) {
      card.classList.add('esgotado');
    }

    const precoFormatado = formatadorMoeda.format(produto.preco);
    const etiquetaEsgotado = !produto.emEstoque 
      ? '<span class="badge-esgotado">Esgotado</span>' 
      : '';
      
    const atributoDisabled = !produto.emEstoque ? 'disabled' : '';
    const textoBotao = produto.emEstoque ? 'Adicionar ao Carrinho' : 'Indisponível';

    card.innerHTML = `
      ${etiquetaEsgotado}
      <img src="${produto.imagem}" alt="${produto.nome}">
      <div class="card-conteudo">
        <span class="categoria">${produto.categoria}</span>
        <h2>${produto.nome}</h2>
        <p class="preco">${precoFormatado}</p>
        <button class="btn-comprar" ${atributoDisabled}>
          ${textoBotao}
        </button>
      </div>
    `;

    // Desafio 3: Incrementa o contador do carrinho ao clicar em produto disponível
    const botao = card.querySelector('.btn-comprar');
    if (produto.emEstoque) {
      botao.addEventListener('click', () => {
        itensNoCarrinho++;
        contadorCarrinhoEl.textContent = itensNoCarrinho;
        mostrarNotificacao(`"${produto.nome}" adicionado ao carrinho!`);
      });
    }

    vitrine.appendChild(card);
  });
}

// Eventos do Desafio 1: Cliques nos botões de categoria
botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    // Remove a classe 'ativo' de todos os botões e adiciona apenas no clicado
    botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
    botao.classList.add('ativo');

    // Atualiza o estado da categoria e refiltra
    categoriaSelecionada = botao.dataset.categoria;
    aplicarFiltros();
  });
});

// Evento do Desafio 2: Digitação no campo de busca (evento 'input')
campoBusca.addEventListener('input', (evento) => {
  termoBusca = evento.target.value;
  aplicarFiltros();
});

// Notificação visual (Toast)
function mostrarNotificacao(mensagem) {
  const notificacaoExistente = document.querySelector('.toast-notificacao');
  if (notificacaoExistente) {
    notificacaoExistente.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast-notificacao';
  toast.textContent = `✅ ${mensagem}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Inicializa o sistema
carregarProdutos();