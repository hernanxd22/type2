"use strict";
(() => {
  // Articulo.ts
  var Articulo = class {
    constructor(codigo, denominacion, precio, unidadMedida) {
      this.detalleFactura = [];
      this.codigo = codigo;
      this.denominacion = denominacion;
      this.precio = precio;
      this.unidadMedida = unidadMedida;
    }
    agregarDetalleFactura(detalleFactura) {
      this.detalleFactura.push(detalleFactura);
    }
  };

  // Cliente.ts
  var Cliente = class {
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
  };

  // DetalleFactura.ts
  var DetalleFactura = class {
    constructor(cantidad, articulo) {
      this.cantidad = cantidad;
      this.articulo = articulo;
    }
    calcularSubTotal() {
      this.subtotal = this.cantidad * this.articulo.precio;
      return this.subtotal;
    }
  };

  // Factura.ts
  var Factura = class {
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
  };

  // TestB.ts
  var TestB = class {
    static main() {
      const cliente = new Cliente(1, "Empresa ABC S.A.", 20123456789);
      const a1 = new Articulo(1, "Harina", 1200, "gr");
      const a2 = new Articulo(2, "Carne", 12e3, "kg");
      const a4 = new Articulo(4, "Papa", 900, "kg");
      const a5 = new Articulo(5, "Azucar", 1500, "gr");
      const factura = new Factura("A", 1, 100, "E", 0, 0, /* @__PURE__ */ new Date());
      const factura1 = new Factura("E", 2, 300, "TD", 0, 0, /* @__PURE__ */ new Date());
      const factura2 = new Factura("I", 3, 500, "TC", 0, 0, /* @__PURE__ */ new Date());
      factura.agregarDetalleFactura(new DetalleFactura(5, a1));
      factura.agregarDetalleFactura(new DetalleFactura(1, a2));
      factura1.agregarDetalleFactura(new DetalleFactura(10, a4));
      factura1.agregarDetalleFactura(new DetalleFactura(3, a5));
      cliente.agregarFactura(factura);
      cliente.agregarFactura(factura1);
      cliente.agregarFactura(factura2);
      factura.calcularTotalItems();
      factura.calcularTotalFinal();
      factura1.calcularTotalItems();
      factura1.calcularTotalFinal();
      factura2.calcularTotalItems();
      factura2.calcularTotalFinal();
      const resultadosDiv = document.getElementById("resultados");
      if (resultadosDiv) {
        resultadosDiv.innerHTML = `
                <h2>\u2705 Simulaci\xF3n Exitosa</h2>
                <p><strong>Factura A (Efectivo):</strong> $${factura.totalFinal.toLocaleString()}</p>
                <p><strong>Factura E (T. D\xE9bito):</strong> $${factura1.totalFinal.toLocaleString()}</p>
                <p><strong>Factura I (T. Cr\xE9dito):</strong> $${factura2.totalFinal.toLocaleString()}</p>
                <hr>
                <h3>Resumen por Cliente:</h3>
                <p>Total facturado en **Efectivo ("E")**: <strong>$${cliente.totalFacturadoXTipoPago("E").toLocaleString()}</strong></p>
                <p>Total general facturado: <strong>$${cliente.totalFacturadoXTipoPago().toLocaleString()}</strong></p>
            `;
      } else {
        console.error("No se encontr\xF3 el DIV con id='resultados'.");
      }
    }
  };
  TestB.main();
})();
