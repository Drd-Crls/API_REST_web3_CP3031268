import Produto from '../models/Produto.js';

export const createProduto = async (req, res) => {
  const produto = await Produto.create(req.body);
  res.status(201).json(produto);
};

export const getProdutos = async (req, res) => {
  const produtos = await Produto.findAll();
  res.json(produtos);
};

export const getProdutoById = async (req, res) => {
  const produto = await Produto.findByPk(req.params.id);
  if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
  res.json(produto);
};

export const updateProduto = async (req, res) => {
  const produto = await Produto.findByPk(req.params.id);
  if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
  await produto.update(req.body);
  res.json(produto);
};

export const deleteProduto = async (req, res) => {
  const produto = await Produto.findByPk(req.params.id);
  if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
  await produto.destroy();
  res.json({ message: 'Produto deletado com sucesso' });
};
