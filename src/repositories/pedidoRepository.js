import { connection } from '../configs/Database.js';

const pedidoRepository = {
    criar: async (pedido, itemPed) => {
        const conn = await connection.getConnection();
        try {
            console.log(pedido.clienteId, pedido.subTotal, pedido.status);
            
            await conn.beginTransaction();
            const sqlPedido = 'INSERT INTO pedidos(cliente_id, subtotal, status) VALUES (?,?,?);';
            const [rowsPedido] = await conn.execute(sqlPedido, [pedido.clienteId, pedido.subTotal, pedido.status]);

            for (const element of itemPed) {
                console.log(rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem);
                const sqlItemPed = 'INSERT INTO itens_pedido(pedido_id, produto_id, quantidade, preco_unitario) VALUES (?,?,?,?);';
                await conn.execute(sqlItemPed, [rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem]);
            }
            await conn.commit();
            return { rowsPedido };
        } catch (error) {
            await conn.rollback();
            throw new Error(error);
        } finally { conn.release(); }
    },

    adicionarItem: async (pedidoId, item) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();
            // ALTERADO: valor_item -> preco_unitario
            const sql = 'INSERT INTO itens_pedido(pedido_id, produto_id, quantidade, preco_unitario) VALUES (?,?,?,?);';
            await conn.execute(sql, [pedidoId, item.produtoId, item.quantidade, item.valorItem]);
            await atualizarSubtotalCalculado(pedidoId, conn);
            await conn.commit();
            return { message: "Item adicionado" };
        } catch (error) {
            await conn.rollback();
            throw new Error(error);
        } finally { conn.release(); }
    },

    editarItem: async (pedidoId, idItem, quantidade) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();
            const sql = 'UPDATE itens_pedido SET quantidade = ? WHERE id = ? AND pedido_id = ?;';
            await conn.execute(sql, [quantidade, idItem, pedidoId]);
            await atualizarSubtotalCalculado(pedidoId, conn);
            await conn.commit();
            return { message: "Item editado" };
        } catch (error) {
            await conn.rollback();
            throw new Error(error);
        } finally { conn.release(); }
    },

    excluirItem: async (pedidoId, idItem) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();
            const sql = 'DELETE FROM itens_pedido WHERE id = ? AND pedido_id = ?;';
            await conn.execute(sql, [idItem, pedidoId]);
            await atualizarSubtotalCalculado(pedidoId, conn);
            await conn.commit();
            return { message: "Item excluído" };
        } catch (error) {
            await conn.rollback();
            throw new Error(error);
        } finally { conn.release(); }
    },

    alterarStatus: async (id, status) => {
        const sql = 'UPDATE pedidos SET status = ? WHERE id = ?;';
        const [rows] = await connection.execute(sql, [status, id]);
        return rows;
    },

    selecionar: async () => {
        const [rows] = await connection.execute('SELECT * FROM pedidos;');
        return rows;
    }
};

async function atualizarSubtotalCalculado(pedidoId, conn) {
    const [rows] = await conn.execute('SELECT SUM(quantidade * preco_unitario) as Total FROM itens_pedido WHERE pedido_id = ?;', [pedidoId]);
    const novoSubtotal = rows[0].Total || 0;
    await conn.execute('UPDATE pedidos SET subtotal = ? WHERE id = ?;', [novoSubtotal, pedidoId]);
}

export default pedidoRepository;