export class Cliente {
    constructor(numero, razonSocial, cuit) {
        this.factura = [];
        this.numero = numero;
        this.razonSocial = razonSocial;
        this.cuit = cuit;
    }
    agregarFactura(factura) {
        this.factura.push(factura);
    }
    totalFacturadoXTipoPago(tipoPago) {
        let total = 0;
        for (const factura of this.factura) {
            if (!tipoPago || factura.tipoPago === tipoPago) {
                total += factura.calcularTotalFinal();
            }
        }
        return total;
    }
}
