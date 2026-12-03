let todosProdutos = [];

async function carregarProdutos() {
  try {
    const resposta = await fetch('produtos.json?v=' + Date.now());
    todosProdutos = await resposta.json();
    renderizar(todosProdutos);
  } catch (erro) {
    document.getElementById('vitrine').innerHTML = '<p>Erro ao carregar ofertas.</p>';
  }
}

function renderizar(lista) {
  const vitrine = document.getElementById('vitrine');
  if (!lista.length) {
    vitrine.innerHTML = '<p>Nenhum produto encontrado.</p>';
    return;
  }

  vitrine.innerHTML = lista.map(p => `
    <article class="card">
      <img src="${p.imagem}" alt="${p.titulo}" loading="lazy">
      <div class="card-body">
        <span class="badge">${p.categoria}</span>
        <h3>${p.titulo}</h3>
        <div class="preco">R$ ${Number(p.preco).toFixed(2).replace('.', ',')}</div>
        <a href="${p.link}" target="_blank" rel="nofollow sponsored noopener" class="btn-comprar">Ver na Shopee</a>
      </div>
    </article>
  `).join('');
}

document.getElementById('filtros').addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  document.querySelectorAll('#filtros button').forEach(b => b.classList.remove('ativo'));
  e.target.classList.add('ativo');
  const cat = e.target.dataset.cat;
  renderizar(cat === 'Todos' ? todosProdutos : todosProdutos.filter(p => p.categoria === cat));
});

document.getElementById('busca').addEventListener('input', e => {
  const termo = e.target.value.toLowerCase();
  renderizar(todosProdutos.filter(p => p.titulo.toLowerCase().includes(termo)));
});

carregarProdutos();

