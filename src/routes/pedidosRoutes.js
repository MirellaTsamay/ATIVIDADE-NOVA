import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js"; 
const pedidosRoutes = Router();

pedidosRoutes.post('/', pedidoController.criar);
pedidosRoutes.get('/', pedidoController.selecionar);
pedidosRoutes.post('/:pedidoId/itens', pedidoController.adicionarItem);
pedidosRoutes.put('/:pedidoId/itens/:id', pedidoController.editarItem);
pedidosRoutes.delete('/:pedidoId/itens/:id', pedidoController.excluirItem);
pedidosRoutes.patch('/:id/status', pedidoController.alterarStatus);

export default pedidosRoutes;