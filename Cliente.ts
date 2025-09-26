import {Factura} from "./Factura";

export class Cliente{
  numero: number;
  razonSocial: string;
  cuit: number;
  factura:Factura[]=[]

  constructor(numero: number, razonSocial: string, cuit: number) {
    this.numero = numero;
    this.razonSocial = razonSocial;
    this.cuit = cuit;
  }

  agregarFactura(factura:Factura): void{
    this.factura.push(factura);
  }

  totalFacturadoXTipoPago(tipoPago?: string): number {
  let total = 0;
  for (const factura of this.factura) {
    if (!tipoPago || factura.tipoPago === tipoPago) {
      total += factura.calcularTotalFinal();
    }
  }
  return total;
  }

  
}
