  import {Articulo} from "./Articulo";
  import {Factura} from "./Factura";

  export class DetalleFactura{
    cantidad: number;
    subtotal ?: number;
    Factura?: Factura;
    articulo: Articulo;

    constructor(cantidad: number, articulo: Articulo) {
      this.cantidad = cantidad;
      this.articulo = articulo;
    }
    calcularSubTotal():number{
      this.subtotal = this.cantidad * this.articulo.precio;
      return this.subtotal;
    }
  }
