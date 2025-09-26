import { Articulo } from "./Articulo";
import { Cliente } from "./Cliente";
import { DetalleFactura } from "./DetalleFactura";
import { Factura } from "./Factura";
export class TestB {
    static main() {
        const cliente = new Cliente(1, "empresa", 153151515);
        const articulo1 = new Articulo(1, "harina", 1200, "gr");
        const articulo2 = new Articulo(2, "carne", 12000, "kg");
        const articulo4 = new Articulo(4, "papa", 900, "kg");
        const articulo5 = new Articulo(5, "azucar", 1500, "gr");
        // OJO: Usamos "TC" en lugar de "ETC" para que sea un tipo de pago válido
        const factura = new Factura("A", 1, 100, "E", 0, 0, new Date());
        const factura1 = new Factura("E", 2, 300, "TD", 0, 0, new Date());
        const factura2 = new Factura("I", 3, 500, "TC", 0, 0, new Date());
        const detafactura = new DetalleFactura(1, articulo1);
        const detafactura1 = new DetalleFactura(2, articulo2);
        const detafactura2 = new DetalleFactura(3, articulo4);
        const detafactura3 = new DetalleFactura(3, articulo5);
        factura.agregarDetalleFactura(detafactura);
        factura.agregarDetalleFactura(detafactura1);
        factura1.agregarDetalleFactura(detafactura2);
        factura1.agregarDetalleFactura(detafactura3);
        cliente.agregarFactura(factura);
        cliente.agregarFactura(factura1);
        cliente.agregarFactura(factura2);
        // CÁLCULOS
        factura.calcularTotalItems();
        factura.calcularTotalFinal();
        factura1.calcularTotalItems();
        factura1.calcularTotalFinal();
        factura2.calcularTotalItems();
        factura2.calcularTotalFinal();
        // SALIDA EN EL NAVEGADOR
        const resultadosDiv = document.getElementById("resultados");
        if (resultadosDiv) {
            resultadosDiv.innerHTML = `
                <h2>✅ Resultados de la Simulación</h2>
                <p>Factura total (A): <strong>$${factura.totalFinal.toLocaleString()}</strong></p>
                <p>Factura 1 total (E): <strong>$${factura1.totalFinal.toLocaleString()}</strong></p>
                <p>Factura 2 total (I): <strong>$${factura2.totalFinal.toLocaleString()}</strong></p>
                <hr>
                <h3>Resumen por Cliente:</h3>
                <p>Total facturado en efectivo ("E"): <strong>$${cliente.totalFacturadoXTipoPago("E").toLocaleString()}</strong></p>
                <p>Total general facturado: <strong>$${cliente.totalFacturadoXTipoPago().toLocaleString()}</strong></p>
            `;
        }
        else {
            // Mensaje de fallback en la consola (F12) si el div no existe
            console.error("No se encontró el DIV con id='resultados'. Verifique su index.html");
            console.log("Total general:", cliente.totalFacturadoXTipoPago());
        }
    }
}
TestB.main();
