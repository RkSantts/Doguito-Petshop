// ─────────────────────────────────────────────
//  Doguito PetShop – lógica de negócio pura
//  (sem dependências de DOM, 100% testável)
// ─────────────────────────────────────────────

let clientes = [];
let pets     = [];
let produtos = [];
let carrinho = [];

function resetEstado() {
  clientes = [];
  pets     = [];
  produtos = [];
  carrinho = [];
}

function criarCliente({ nome, email, vip = false }) {
  if (!nome || nome.trim() === '') return { sucesso: false, erro: 'Nome inválido' };
  if (!email || !email.includes('@')) return { sucesso: false, erro: 'Email inválido' };
  const cliente = { nome: nome.trim(), email: email.trim(), vip: Boolean(vip) };
  clientes.push(cliente);
  return { sucesso: true, cliente };
}

function getClientes() {
  return [...clientes];
}

function cadastrarPet({ nome, tipo, idade }) {
  if (!nome || nome.trim() === '') return { sucesso: false, erro: 'Pet precisa de nome' };
  if (!tipo || tipo.trim() === '') return { sucesso: false, erro: 'Pet precisa de tipo' };
  const idadeNum = Number(idade);
  if (!Number.isFinite(idadeNum) || idadeNum < 0) return { sucesso: false, erro: 'Idade inválida' };
  const pet = { nome: nome.trim(), tipo: tipo.trim(), idade: idadeNum };
  pets.push(pet);
  return { sucesso: true, pet };
}

function getPets() {
  return [...pets];
}

function criarProduto({ nome, preco }) {
  const precoNum = Number(preco);
  if (!Number.isFinite(precoNum) || precoNum < 0) return { sucesso: false, erro: 'Preço inválido' };
  if (precoNum === 0) return { sucesso: false, erro: 'Preço não pode ser zero' };
  const produto = { nome: String(nome).trim(), preco: precoNum };
  produtos.push(produto);
  return { sucesso: true, produto };
}

function getProdutos() {
  return [...produtos];
}

function adicionarAoCarrinho(produto) {
  if (!produto || produto.preco === 0) return { sucesso: false, erro: 'Produto inválido' };
  carrinho.push(produto);
  return { sucesso: true };
}

function removerDoCarrinho() {
  if (carrinho.length === 0) return { sucesso: false, erro: 'Carrinho vazio' };
  const removido = carrinho.shift();
  return { sucesso: true, removido };
}

function getCarrinho() {
  return [...carrinho];
}

function limparCarrinho() {
  carrinho = [];
}

function calcularTotal(clienteVip = false) {
  let total = carrinho.reduce((acc, p) => acc + p.preco, 0);
  if (total > 100) total *= 0.9;
  if (clienteVip) total *= 0.85;
  return parseFloat(total.toFixed(2));
}

function finalizarCompra(clienteVip = false) {
  const total = calcularTotal(clienteVip);
  limparCarrinho();
  return { sucesso: true, total };
}

function criarCarrossel(totalSlides) {
  let index = 0;
  function next() {
    index++;
    if (index >= totalSlides) index = 0;
    return index;
  }
  function prev() {
    index--;
    if (index < 0) index = totalSlides - 1;
    return index;
  }
  function getIndex() { return index; }
  return { next, prev, getIndex };
}

module.exports = {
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
};