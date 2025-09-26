import { Articulo } from "./Articulo";
import { Cliente } from "./Cliente";
import { DetalleFactura } from "./DetalleFactura";
import { Factura } from "./Factura";

export class TestB {
    static main(): void {
        
        const cliente = new Cliente(1, "Empresa ABC S.A.", 20123456789);

        const a1 = new Articulo(1, "Harina", 1200, "gr");
        const a2 = new Articulo(2, "Carne", 12000, "kg");
        const a4 = new Articulo(4, "Papa", 900, "kg");
        const a5 = new Articulo(5, "Azucar", 1500, "gr");

    
        const factura = new Factura("A", 1, 100, "E",0,0,new Date()); 
        const factura1 = new Factura("E", 2, 300, "TD",0,0,new Date()); 
        const factura2 = new Factura("I", 3, 500, "TC",0,0, new Date());

        factura.agregarDetalleFactura(new DetalleFactura(5, a1));
        factura.agregarDetalleFactura(new DetalleFactura(1, a2));

        factura1.agregarDetalleFactura(new DetalleFactura(10, a4));
        factura1.agregarDetalleFactura(new DetalleFactura(3, a5));

        cliente.agregarFactura(factura);
        cliente.agregarFactura(factura1);
        cliente.agregarFactura(factura2);

    
        factura.calcularTotalItems(); factura.calcularTotalFinal();
        factura1.calcularTotalItems(); factura1.calcularTotalFinal();
        factura2.calcularTotalItems(); factura2.calcularTotalFinal();


        const resultadosDiv = document.getElementById("resultados");

        if (resultadosDiv) {
            resultadosDiv.innerHTML = `
                <p><strong>Factura A (Efectivo):</strong> $${factura.totalFinal.toLocaleString()}</p>
                <p><strong>Factura E (T. Débito):</strong> $${factura1.totalFinal.toLocaleString()}</p>
                <p><strong>Factura I (T. Crédito):</strong> $${factura2.totalFinal.toLocaleString()}</p>
                <hr>
                <h3>Resumen por Cliente:</h3>
                <p>Total facturado en **Efectivo ("E")**: <strong>$${cliente.totalFacturadoXTipoPago("E").toLocaleString()}</strong></p>
                <p>Total general facturado: <strong>$${cliente.totalFacturadoXTipoPago().toLocaleString()}</strong></p>
            `;
        } else {
            console.error("No se encontró el DIV con id='resultados'.");
        }
    }
}

TestB.main(); // ¡Crucial! Esta línea ejecuta todo al cargar el script