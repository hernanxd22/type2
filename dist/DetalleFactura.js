export class DetalleFactura {
    constructor(cantidad, articulo) {
        this.cantidad = cantidad;
        this.articulo = articulo;
    }
    calcularSubTotal() {
        this.subtotal = this.cantidad * this.articulo.precio;
        return this.subtotal;
    }
}
