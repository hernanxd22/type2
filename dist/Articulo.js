export class Articulo {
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
}
