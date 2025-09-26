const TIPOS_PAGO_VALIDOS = ["E", "TD", "TC", "CC", "TR"];
export class Factura {
    constructor(letra, numero, recargo, tipoPago, totalItems, totalFinal, fecha) {
        this.detalleFactura = [];
        this.letra = letra;
        this.numero = numero;
        this.recargo = recargo;
        this.tipoPago = tipoPago;
        this.totalItems = totalItems;
        this.totalFinal = totalFinal;
        this.fecha = fecha;
    }
    agregarDetalleFactura(detalleFactura) {
        this.detalleFactura.push(detalleFactura);
    }
    calcularTotalItems() {
        let total = 0;
        for (const detalle of this.detalleFactura) {
            total += detalle.calcularSubTotal();
        }
        this.totalItems = total;
        return this.totalItems;
    }
    calcularTotalFinal() {
        this.totalFinal = this.totalItems + this.recargo;
        return this.totalFinal;
    }
}
