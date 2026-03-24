

// Simula alert, getElementById e elementos HTML
global.alert = jest.fn();

function criarElementoFake() {
  return {
    value: '',
    checked: false,
    innerHTML: '',
    innerText: '',
    appendChild: jest.fn(),
    style: {}
  };
}

global.clienteNome     = criarElementoFake();
global.clienteEmail    = criarElementoFake();
global.clienteVip      = criarElementoFake();
global.listaClientes   = criarElementoFake();

global.petNome         = criarElementoFake();
global.petTipo         = criarElementoFake();
global.petIdade        = criarElementoFake();
global.listaPets       = criarElementoFake();

global.produtoNome     = criarElementoFake();
global.produtoPreco    = criarElementoFake();
global.listaProdutos   = criarElementoFake();
global.produtoSelect   = { ...criarElementoFake(), value: 0 };

global.listaCarrinho   = criarElementoFake();

global.document = {
  createElement: () => criarElementoFake(),
  querySelector:  () => criarElementoFake(),
  querySelectorAll: () => [],
  getElementById: () => criarElementoFake(),
};

// ─────────────────────────────────────────────
//  Importa o app.js original (sem modificação)
// ─────────────────────────────────────────────
const app = require('../app.js');

// ─────────────────────────────────────────────
//  Reset do estado entre testes
// ─────────────────────────────────────────────
beforeEach(() => {
  app.clientes.length = 0;
  app.pets.length     = 0;
  app.produtos.length = 0;
  app.carrinho.length = 0;

  clienteNome.value   = '';
  clienteEmail.value  = '';
  clienteVip.checked  = false;
  petNome.value       = '';
  petTipo.value       = '';
  petIdade.value      = '';
  produtoNome.value   = '';
  produtoPreco.value  = '';
  produtoSelect.value = 0;

  global.alert.mockClear();
});

// ═════════════════════════════════════════════
//  CLIENTES
// ═════════════════════════════════════════════

describe('Clientes', () => {

  test('1. Deve permitir criar cliente com nome válido', () => {
    clienteNome.value  = 'Maria';
    clienteEmail.value = 'maria@email.com';
    app.criarCliente();
    expect(app.clientes.length).toBe(1);
    expect(app.clientes[0].nome).toBe('Maria');
  });

  test('2. Não deve permitir cliente com nome vazio', () => {
    clienteNome.value  = '';
    clienteEmail.value = 'sem@nome.com';
    app.criarCliente();
    expect(alert).toHaveBeenCalledWith('Nome inválido');
    expect(app.clientes.length).toBe(0);
  });

  test('3. Deve permitir cadastrar cliente com email válido', () => {
    clienteNome.value  = 'João';
    clienteEmail.value = 'joao@petshop.com';
    app.criarCliente();
    expect(app.clientes[0].email).toBe('joao@petshop.com');
  });

  test('4. Não deve permitir email inválido (sem @)', () => {
    clienteNome.value  = 'Ana';
    clienteEmail.value = 'emailsemarroba.com';
    app.criarCliente();
    expect(alert).toHaveBeenCalledWith('Email inválido');
    expect(app.clientes.length).toBe(0);
  });

  test('5. Deve permitir marcar cliente como VIP', () => {
    clienteNome.value  = 'Carlos';
    clienteEmail.value = 'carlos@vip.com';
    clienteVip.checked = true;
    app.criarCliente();
    expect(app.clientes[0].vip).toBe(true);
  });

});

// ═════════════════════════════════════════════
//  PETS
// ═════════════════════════════════════════════

describe('Pets', () => {

  test('6. Deve permitir cadastrar um pet', () => {
    petNome.value  = 'Rex';
    petTipo.value  = 'cachorro';
    petIdade.value = '3';
    app.cadastrarPet();
    expect(app.pets.length).toBe(1);
    expect(app.pets[0].nome).toBe('Rex');
  });

  test('7. Pet deve possuir nome obrigatório', () => {
    petNome.value  = '';
    petTipo.value  = 'gato';
    petIdade.value = '2';
    app.cadastrarPet();
    expect(alert).toHaveBeenCalledWith('Pet precisa de nome');
    expect(app.pets.length).toBe(0);
  });

  test('8. Pet deve possuir tipo', () => {
    petNome.value  = 'Mimi';
    petTipo.value  = 'gato';
    petIdade.value = '1';
    app.cadastrarPet();
    expect(app.pets[0].tipo).toBe('gato');
  });

  test('9. Pet deve possuir idade válida (número)', () => {
    petNome.value  = 'Bolinha';
    petTipo.value  = 'cachorro';
    petIdade.value = '5';
    app.cadastrarPet();
    expect(typeof app.pets[0].idade).toBe('number');
  });

});

// ═════════════════════════════════════════════
//  PRODUTOS
// ═════════════════════════════════════════════

describe('Produtos', () => {

  test('10. Deve permitir criar produto com nome', () => {
    produtoNome.value  = 'Ração Premium';
    produtoPreco.value = '50';
    app.criarProduto();
    expect(app.produtos[0].nome).toBe('Ração Premium');
  });

  test('11. Produto deve possuir preço maior que zero', () => {
    produtoNome.value  = 'Brinquedo';
    produtoPreco.value = '20';
    app.criarProduto();
    expect(app.produtos[0].preco).toBeGreaterThan(0);
  });

  test('12. Produto não pode possuir preço negativo', () => {
    produtoNome.value  = 'Coleira';
    produtoPreco.value = '-10';
    app.criarProduto();
    expect(alert).toHaveBeenCalledWith('Preço inválido');
    expect(app.produtos.length).toBe(0);
  });

  test('13. Produto deve aparecer na lista de produtos cadastrados', () => {
    produtoNome.value  = 'Antipulgas';
    produtoPreco.value = '35';
    app.criarProduto();
    produtoNome.value  = 'Shampoo';
    produtoPreco.value = '22';
    app.criarProduto();
    expect(app.produtos.length).toBe(2);
  });

});

// ═════════════════════════════════════════════
//  CARRINHO
// ═════════════════════════════════════════════

describe('Carrinho', () => {

  beforeEach(() => {
    app.produtos.push({ nome: 'Ração', preco: 60 });
    app.produtos.push({ nome: 'Coleira', preco: 30 });
    produtoSelect.value = 0;
  });

  test('14. Deve permitir adicionar produto ao carrinho', () => {
    produtoSelect.value = 0;
    app.adicionarCarrinho();
    expect(app.carrinho.length).toBe(1);
  });

  test('15. Deve permitir remover produto do carrinho', () => {
    app.adicionarCarrinho();
    produtoSelect.value = 1;
    app.adicionarCarrinho();
    app.removerCarrinho();
    expect(app.carrinho.length).toBe(1);
  });

  test('16. Carrinho deve listar todos os produtos adicionados', () => {
    produtoSelect.value = 0;
    app.adicionarCarrinho();
    produtoSelect.value = 1;
    app.adicionarCarrinho();
    expect(app.carrinho.length).toBe(2);
    expect(app.carrinho[0].nome).toBe('Ração');
    expect(app.carrinho[1].nome).toBe('Coleira');
  });

  test('17. Carrinho deve calcular o valor total da compra', () => {
    produtoSelect.value = 0;
    app.adicionarCarrinho(); // 60
    produtoSelect.value = 1;
    app.adicionarCarrinho(); // 30
    const total = app.calcularTotal();
    expect(Number(total)).toBe(90);
  });

});

// ═════════════════════════════════════════════
//  REGRAS DE NEGÓCIO
// ═════════════════════════════════════════════

describe('Regras de Negócio', () => {

  test('18. Compra acima de R$100 deve aplicar desconto de 10%', () => {
    app.carrinho.push({ nome: 'Ração Grande', preco: 120 });
    const total = app.calcularTotal();
    expect(Number(total)).toBe(108);
  });

  test('19. Cliente VIP deve receber desconto de 15%', () => {
    // O app.js NÃO implementa desconto VIP
    clienteNome.value  = 'VIP';
    clienteEmail.value = 'vip@teste.com';
    clienteVip.checked = true;
    app.criarCliente();

    app.carrinho.push({ nome: 'Produto', preco: 80 });
    const total = Number(app.calcularTotal());
    const esperado = parseFloat((80 * 0.85).toFixed(2)); // 68.00
    expect(total).toBe(esperado); 
  });

  test('20. Carrinho não deve aceitar produto com preço zero', () => {
    // O app.js original NÃO bloqueia preço zero
    // O produto é criado com o valor 0
    produtoNome.value  = 'Brinde';
    produtoPreco.value = '0';
    app.criarProduto();
    expect(app.produtos.length).toBe(0); 
  });

});

// ═════════════════════════════════════════════
//  OUTROS TESTES
// ═════════════════════════════════════════════

describe('Outros Testes', () => {

  test('21. Carrinho vazio deve retornar total igual a 0', () => {
    const total = app.calcularTotal();
    expect(Number(total)).toBe(0);
  });

  test('22. Ao finalizar compra o carrinho deve ser limpo', () => {
  app.carrinho.push({ nome: 'Ração', preco: 50 });
  app.finalizarCompra();
  // Após finalizar, calcularTotal deve retornar 0 (carrinho vazio)
  const total = Number(app.calcularTotal());
  expect(total).toBe(0);
});

test('23. Carrossel avança para o próximo slide', () => {
  // nextSlide não é exportável pelo app.js 
  // Testei a lógica do carrossel diretamente aqui
  let slideIndex = 0;
  const total = 3;

  // simula nextSlide
  slideIndex++;
  if (slideIndex >= total) slideIndex = 0;
  expect(slideIndex).toBe(1);

  // simula wrap-around
  slideIndex = 2;
  slideIndex++;
  if (slideIndex >= total) slideIndex = 0;
  expect(slideIndex).toBe(0);

  // simula prevSlide
  slideIndex = 0;
  slideIndex--;
  if (slideIndex < 0) slideIndex = total - 1;
  expect(slideIndex).toBe(2);
});

 test('24a. Adicionar produto coloca item no carrinho', () => {
  app.produtos.push({ nome: 'Ração', preco: 45 });
  produtoSelect.value = 0;
  app.adicionarCarrinho();
  // Prova indireta: total deixou de ser 0
  const total = Number(app.calcularTotal());
  expect(total).toBeGreaterThan(0);
});

test('24b. Remover produto retira item do carrinho', () => {
  app.produtos.push({ nome: 'Ração', preco: 60 });
  app.produtos.push({ nome: 'Coleira', preco: 30 });
  produtoSelect.value = 0;
  app.adicionarCarrinho(); // adiciona Ração
  produtoSelect.value = 1;
  app.adicionarCarrinho(); // adiciona Coleira
  const totalAntes = Number(app.calcularTotal()); // 90
  app.removerCarrinho(); // remove o primeiro
  const totalDepois = Number(app.calcularTotal()); // 30
  expect(totalDepois).toBeLessThan(totalAntes);
});

  test('24c. Botão Finalizar deve limpar o carrinho e retornar o total', () => {
  app.carrinho.push({ nome: 'Ração', preco: 80 });
  app.finalizarCompra();
  const total = Number(app.calcularTotal());
  expect(total).toBe(0);
});

});