import { Pedido } from "../models/Pedido.js";
import { ItensPedido } from "../models/ItensPedido.js";
import pedidoRepository from "../repositories/PedidoRepository.js"; 
import { statusPedido } from "../enum/statusPedido.js";

const pedidoController = {
    adicionarItem: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const item = ItensPedido.criar(req.body);
            const result = await pedidoRepository.adicionarItem(pedidoId, item);
            res.status(201).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    editarItem: async (req, res) => {
        try {
            const { pedidoId, id } = req.params;
            const { quantidade } = req.body;
            const result = await pedidoRepository.editarItem(pedidoId, id, quantidade);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    excluirItem: async (req, res) => {
        try {
            const { pedidoId, id } = req.params;
            const result = await pedidoRepository.excluirItem(pedidoId, id);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    alterarStatus: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { status } = req.body;
            const result = await pedidoRepository.alterarStatus(id, status);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

   criar: async (req, res) => {
        try {
            let { clienteId, itens } = req.body;
            
            const itensPedido = itens.map(item => ItensPedido.criar({
                produtoId: item.produtoId,
                quantidade: item.quantidade,
                valorItem: item.preco_unitario
            }));
            
            const total = ItensPedido.calcularTotal(itens)
            
            const pedido = Pedido.criar({ clienteId: clienteId, subTotal: total, status: statusPedido.ABERTO });
            
            const result = await pedidoRepository.criar(pedido, itensPedido);
            res.status(201).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },
    selecionar: async (req, res) => {
        try {
            const result = await pedidoRepository.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    }
};

export default pedidoController;