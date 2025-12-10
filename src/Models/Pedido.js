export default class Pedido
{
    constructor(nomePedido, dataDia, hora, lugar, valorFinal, statusAtual)
    {   
        this.nomePedido = nomePedido;
        this.dataDia = dataDia;
        this.hora = hora;
        this.lugar = lugar;
        this.valorFinal = valorFinal;
        this.statusAtual = statusAtual;
    }
}