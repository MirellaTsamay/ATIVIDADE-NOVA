export class ItensPedido {
    #id; #pedidoId; #produtoId; #quantidade; #valorItem;

    constructor(pPedidoId, pProdutoId, pQuantidade, pValorItem, pId) {
        this.#pedidoId = pPedidoId;
        this.#produtoId = pProdutoId;
        this.#quantidade = pQuantidade;
        this.#valorItem = pValorItem;
        this.#id = pId;
    }

    get id() { return this.#id; }
    get pedidoId() { return this.#pedidoId; }
    get produtoId() { return this.#produtoId; }
    get quantidade() { return this.#quantidade; }
    get valorItem() { return this.#valorItem; }

    static criar(dados) {
        return new ItensPedido(dados.pedidoId, dados.produtoId, dados.quantidade, dados.valorItem, null);
    }

    static calcularTotal(itens){
        return itens.reduce((total, item) => total + (Number(item.quantidade) * Number(item.valorItem)), 0);
    }
}