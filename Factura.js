"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Factura = void 0;
var TIPOS_PAGO_VALIDOS = ["E", "TD", "TC", "CC", "TR"];
var Factura = /** @class */ (function () {
    function Factura(letra, numero, recargo, tipoPago, totalItems, totalFinal, fecha) {
        this.detalleFactura = [];
        this.letra = letra;
        this.numero = numero;
        this.recargo = recargo;
        this.tipoPago = tipoPago;
        this.totalItems = totalItems;
        this.totalFinal = totalFinal;
        this.fecha = fecha;
    }
    Factura.prototype.agregarDetalleFactura = function (detalleFactura) {
        this.detalleFactura.push(detalleFactura);
    };
    Factura.prototype.calcularTotalItems = function () {
        var total = 0;
        for (var _i = 0, _a = this.detalleFactura; _i < _a.length; _i++) {
            var detalle = _a[_i];
            total += detalle.calcularSubTotal();
        }
        this.totalItems = total;
        return this.totalItems;
    };
    Factura.prototype.calcularTotalFinal = function () {
        this.totalFinal = this.totalItems + this.recargo;
        return this.totalFinal;
    };
    return Factura;
}());
exports.Factura = Factura;
