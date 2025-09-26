import { DetalleFactura } from "./DetalleFactura";
import { Cliente } from "./Cliente";

const TIPOS_PAGO_VALIDOS = ["E", "TD", "TC", "CC", "TR"];

export class Factura{
  letra: string;
  numero: number;
  recargo: number;
  tipoPago: string;
  totalItems: number;
  totalFinal: number;
  fecha: Date;
  cliente?: Cliente;
  detalleFactura: DetalleFactura[] = [];

  constructor(
    letra: string,
    numero: number,
    recargo: number,
    tipoPago: string,
    totalItems: number,
    totalFinal: number,
    fecha: Date
  ) 
  { 
    this.letra = letra;
    this.numero = numero;
    this.recargo = recargo;
    this.tipoPago = tipoPago;
    this.totalItems = totalItems;
    this.totalFinal = totalFinal;
    this.fecha = fecha;
  } 

  agregarDetalleFactura(detalleFactura: DetalleFactura): void {
    this.detalleFactura.push(detalleFactura);
  }

  calcularTotalItems(): number {
    let total = 0;
    for (const detalle of this.detalleFactura) {
      total += detalle.calcularSubTotal(); 
    }

    this.totalItems = total;
    return this.totalItems;
  }

  calcularTotalFinal(): number{
    this.totalFinal= this.totalItems + this.recargo;
    return this.totalFinal;
  }
}