"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestB = void 0;
var Articulo_1 = require("./Articulo");
var Cliente_1 = require("./Cliente");
var DetalleFactura_1 = require("./DetalleFactura");
var Factura_1 = require("./Factura");
var TestB = /** @class */ (function () {
    function TestB() {
    }
    TestB.main = function () {
        var output = document.getElementById("output");
        function log(msg) {
            if (output) {
                output.innerText += msg + "\n";
            }
            else {
                console.log(msg);
            }
        }
        var cliente = new Cliente_1.Cliente(1, "empresa", 153151515);
        var articulo1 = new Articulo_1.Articulo(1, "harina", 1200, "gr");
        var articulo2 = new Articulo_1.Articulo(2, "carne", 12000, "kg");
        var articulo3 = new Articulo_1.Articulo(3, "cebolla", 1000, "kg");
        var articulo4 = new Articulo_1.Articulo(4, "papa", 900, "kg");
        var articulo5 = new Articulo_1.Articulo(5, "azucar", 1500, "gr");
        var factura = new Factura_1.Factura("A", 1, 100, "E", 0, 0, new Date());
        var factura1 = new Factura_1.Factura("E", 2, 300, "TD", 0, 0, new Date());
        var factura2 = new Factura_1.Factura("I", 3, 500, "TC", 0, 0, new Date());
        var detafactura = new DetalleFactura_1.DetalleFactura(1, articulo1);
        var detafactura1 = new DetalleFactura_1.DetalleFactura(2, articulo2);
        var detafactura2 = new DetalleFactura_1.DetalleFactura(3, articulo4);
        var detafactura3 = new DetalleFactura_1.DetalleFactura(3, articulo5);
        factura.agregarDetalleFactura(detafactura);
        factura.agregarDetalleFactura(detafactura1);
        factura1.agregarDetalleFactura(detafactura2);
        factura1.agregarDetalleFactura(detafactura3);
        cliente.agregarFactura(factura);
        cliente.agregarFactura(factura1);
        cliente.agregarFactura(factura2);
        factura.calcularTotalItems();
        factura.calcularTotalFinal();
        factura1.calcularTotalItems();
        factura1.calcularTotalFinal();
        factura2.calcularTotalItems();
        factura2.calcularTotalFinal();
        log("Factura total: " + factura.totalFinal);
        log("Factura 1 total: " + factura1.totalFinal);
        log("Factura 2 total: " + factura2.totalFinal);
        log("Total en efectivo: " + cliente.totalFacturadoXTipoPago("E"));
        log("Total general: " + cliente.totalFacturadoXTipoPago(null));
    };
    return TestB;
}());
exports.TestB = TestB;
TestB.main();
