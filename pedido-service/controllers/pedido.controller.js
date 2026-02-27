import Pedido from '../models/Pedido.js';
import fetch from 'node-fetch';

const validarCliente = async (clienteId) => {
  const res = await fetch(`${process.env.CLIENTE_SERVICE_URL}/${clienteId}`);
  if (!res.ok) throw new Error('Cliente não encontrado');
};

const validarProdutos = async (produtos) => {
  if (!Array.isArray(produtos) || produtos.length === 0) {
    throw new Error('Lista de produtos inválida');
  }
  for (const p of produtos) {
    const res = await fetch(`${process.env.PRODUTO_SERVICE_URL}/${p.produtoId}`);
    if (!res.ok) throw new Error(`Produto ${p.produtoId} não encontrado`);
  }
};

export const createPedido = async (req, res) => {
  try {
    await validarCliente(req.body.clienteId);
    await validarProdutos(req.body.produtos);
    const pedido = await Pedido.create(req.body);
    res.status(201).json(pedido);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getPedidos = async (req, res) => {
  const pedidos = await Pedido.findAll();
  res.json(pedidos);
};

export const getPedidoById = async (req, res) => {
  const pedido = await Pedido.findByPk(req.params.id);
  if (!pedido) return res.status(404).json({ error: 'Pedido não encontrado' });
  res.json(pedido);
};

export const updatePedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) return res.status(404).json({ error: 'Pedido não encontrado' });

    if (req.body.clienteId && req.body.clienteId !== pedido.clienteId) {
      await validarCliente(req.body.clienteId);
    }
    if (req.body.produtos) {
      await validarProdutos(req.body.produtos);
    }

    await pedido.update(req.body);
    res.json(pedido);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deletePedido = async (req, res) => {
  const pedido = await Pedido.findByPk(req.params.id);
  if (!pedido) return res.status(404).json({ error: 'Pedido não encontrado' });
  await pedido.destroy();
  res.json({ message: 'Pedido deletado com sucesso' });
};
