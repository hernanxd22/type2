"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cliente = void 0;
var Cliente = /** @class */ (function () {
    function Cliente(numero, razonSocial, cuit) {
        this.factura = [];
        this.numero = numero;
        this.razonSocial = razonSocial;
        this.cuit = cuit;
    }
    Cliente.prototype.agregarFactura = function (factura) {
        this.factura.push(factura);
    };
    Cliente.prototype.totalFacturadoXTipoPago = function (tipoPago) {
        var total = 0;
        for (var _i = 0, _a = this.factura; _i < _a.length; _i++) {
            var factura = _a[_i];
            if (!tipoPago || factura.tipoPago === tipoPago) {
                total += factura.calcularTotalFinal();
            }
        }
        return total;
    };
    return Cliente;
}());
exports.Cliente = Cliente;
