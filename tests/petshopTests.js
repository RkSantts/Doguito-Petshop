
const {
  resetEstado,
  criarCliente,
  getClientes,
  cadastrarPet,
  getPets,
  criarProduto,
  getProdutos,
  adicionarAoCarrinho,
  removerDoCarrinho,
  getCarrinho,
  limparCarrinho,
  calcularTotal,
  finalizarCompra,
  criarCarrossel,
} = require('../src/petshop');

beforeEach(() => {
  resetEstado();
});

// ─────────────────────────────────────────────────────
//  TESTES UNITÁRIOS
// ─────────────────────────────────────────────────────

describe('Clientes – Testes Unitários', () => {

  test('1. Deve permitir criar cliente com nome válido', () => {
    const resultado = criarCliente({ nome: 'Maria', email: 'maria@email.com' });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.cliente.nome).toBe('Maria');
  });

  test('2. Não deve permitir cliente com nome vazio', () => {
    const resultado = criarCliente({ nome: '', email: 'sem@nome.com' });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/nome/i);
  });

  test('3. Deve permitir cadastrar cliente com email válido', () => {
    const resultado = criarCliente({ nome: 'João', email: 'joao@petshop.com' });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.cliente.email).toBe('joao@petshop.com');
  });

  test('4. Não deve permitir email inválido (sem @)', () => {
    const resultado = criarCliente({ nome: 'Ana', email: 'emailsemarroba.com' });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/email/i);
  });

  test('5. Deve permitir marcar cliente como VIP', () => {
    const resultado = criarCliente({ nome: 'Carlos', email: 'carlos@vip.com', vip: true });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.cliente.vip).toBe(true);
  });

});

describe('Pets – Testes Unitários', () => {

  test('6. Deve permitir cadastrar um pet', () => {
    const resultado = cadastrarPet({ nome: 'Rex', tipo: 'cachorro', idade: 3 });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.pet.nome).toBe('Rex');
  });

  test('7. Pet deve possuir nome obrigatório', () => {
    const resultado = cadastrarPet({ nome: '', tipo: 'gato', idade: 2 });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/nome/i);
  });

  test('8. Pet deve possuir tipo (cachorro, gato, etc)', () => {
    const resultado = cadastrarPet({ nome: 'Mimi', tipo: '', idade: 1 });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/tipo/i);
  });

  test('9. Pet deve possuir idade válida (número)', () => {
    const resultado = cadastrarPet({ nome: 'Bolinha', tipo: 'cachorro', idade: 'abc' });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/idade/i);
  });

});

describe('Produtos – Testes Unitários', () => {

  test('10. Deve permitir criar produto com nome', () => {
    const resultado = criarProduto({ nome: 'Ração Premium', preco: 50 });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.produto.nome).toBe('Ração Premium');
  });

  test('11. Produto deve possuir preço maior que zero', () => {
    const resultado = criarProduto({ nome: 'Brinquedo', preco: 20 });
    expect(resultado.sucesso).toBe(true);
    expect(resultado.produto.preco).toBeGreaterThan(0);
  });

  test('12. Produto não pode possuir preço negativo', () => {
    const resultado = criarProduto({ nome: 'Coleira', preco: -10 });
    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toMatch(/preço/i);
  });

  test('13. Produto deve aparecer na lista de produtos cadastrados', () => {
    criarProduto({ nome: 'Antipulgas', preco: 35 });
    criarProduto({ nome: 'Shampoo', preco: 22 });
    const lista = getProdutos();
    expect(lista).toHaveLength(2);
    expect(lista[0].nome).toBe('Antipulgas');
    expect(lista[1].nome).toBe('Shampoo');
  });

});

describe('Carrinho – Testes Unitários', () => {

  const produtoA = { nome: 'Ração', preco: 60 };
  const produtoB = { nome: 'Coleira', preco: 30 };

  test('14. Deve permitir adicionar produto ao carrinho', () => {
    const resultado = adicionarAoCarrinho(produtoA);
    expect(resultado.sucesso).toBe(true);
    expect(getCarrinho()).toHaveLength(1);
  });

  test('15. Deve permitir remover produto do carrinho', () => {
    adicionarAoCarrinho(produtoA);
    adicionarAoCarrinho(produtoB);
    const resultado = removerDoCarrinho();
    expect(resultado.sucesso).toBe(true);
    expect(getCarrinho()).toHaveLength(1);
  });

  test('16. Carrinho deve listar todos os produtos adicionados', () => {
    adicionarAoCarrinho(produtoA);
    adicionarAoCarrinho(produtoB);
    const lista = getCarrinho();
    expect(lista).toHaveLength(2);
    expect(lista[0].nome).toBe('Ração');
    expect(lista[1].nome).toBe('Coleira');
  });

  test('17. Carrinho deve calcular o valor total da compra', () => {
    adicionarAoCarrinho(produtoA); // 60
    adicionarAoCarrinho(produtoB); // 30
    const total = calcularTotal();
    expect(total).toBe(90);
  });

});

describe('Regras de Negócio – Testes Unitários', () => {

  test('18. Compra acima de R$100 deve aplicar desconto de 10%', () => {
    adicionarAoCarrinho({ nome: 'Ração Grande', preco: 120 });
    const total = calcularTotal();
    expect(total).toBe(parseFloat((120 * 0.9).toFixed(2))); // 108.00
  });

  test('19. Cliente VIP deve receber desconto de 15%', () => {
    adicionarAoCarrinho({ nome: 'Brinquedo', preco: 80 });
    const total = calcularTotal(true);
    expect(total).toBe(parseFloat((80 * 0.85).toFixed(2))); // 68.00
  });

  test('19b. Cliente VIP com compra acima de R$100 acumula descontos', () => {
    adicionarAoCarrinho({ nome: 'Ração Premium', preco: 150 });
    const total = calcularTotal(true);
    expect(total).toBe(parseFloat((150 * 0.9 * 0.85).toFixed(2))); // 114.75
  });

  test('20. Carrinho não deve aceitar produto com preço igual a zero', () => {
    const resultado = adicionarAoCarrinho({ nome: 'Brinde', preco: 0 });
    expect(resultado.sucesso).toBe(false);
    expect(getCarrinho()).toHaveLength(0);
  });

});

describe('Outros Testes – Testes Unitários', () => {

  test('21. Carrinho vazio deve retornar total igual a 0', () => {
    const total = calcularTotal();
    expect(total).toBe(0);
  });

  test('22. Ao finalizar compra o carrinho deve ser limpo', () => {
    adicionarAoCarrinho({ nome: 'Ração', preco: 50 });
    finalizarCompra();
    expect(getCarrinho()).toHaveLength(0);
  });

  test('23. Carrossel deve trocar de slide (next + wrap-around)', () => {
    const carrossel = criarCarrossel(3);
    expect(carrossel.getIndex()).toBe(0);
    carrossel.next();
    expect(carrossel.getIndex()).toBe(1);
    carrossel.next();
    expect(carrossel.getIndex()).toBe(2);
    carrossel.next(); // wrap
    expect(carrossel.getIndex()).toBe(0);
  });

  test('23b. Carrossel deve retroceder e fazer wrap-around', () => {
    const carrossel = criarCarrossel(3);
    carrossel.prev(); // 0 → 2
    expect(carrossel.getIndex()).toBe(2);
  });

  test('24a. Botão Adicionar deve incluir produto no carrinho', () => {
    criarProduto({ nome: 'Ração', preco: 45 });
    const produto = getProdutos()[0];
    adicionarAoCarrinho(produto);
    expect(getCarrinho()).toHaveLength(1);
  });

  test('24b. Botão Remover deve excluir o primeiro produto do carrinho', () => {
    adicionarAoCarrinho({ nome: 'A', preco: 10 });
    adicionarAoCarrinho({ nome: 'B', preco: 20 });
    removerDoCarrinho();
    expect(getCarrinho()[0].nome).toBe('B');
  });

  test('24c. Botão Finalizar deve limpar o carrinho e retornar o total', () => {
    adicionarAoCarrinho({ nome: 'Ração', preco: 80 });
    const resultado = finalizarCompra();
    expect(resultado.sucesso).toBe(true);
    expect(resultado.total).toBe(80);
    expect(getCarrinho()).toHaveLength(0);
  });

});


