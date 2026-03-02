class Productos {
    static contadorProductos = 0;
    constructor(nombre, precio) {
        this._idProducto = ++Productos.contadorProductos;
        this._nombre=nombre;
        this._precio=precio;
    }
    get idProducto() {
        return this._idProducto;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }

    get precio() {
        return this._precio;
    }
    set precio(precio) {
        this._precio = precio;
    }
    mostrarDatos() {
        return `idProducto: ${this._idProducto}, nombre: ${this._nombre}, precio: ${this._precio}`;
    }
    
}

class Orden {
    static contadorOrdenes = 0;
    static get MAX_PRODUCTOS() {
        return 5;
    }
    constructor() {
        this._idOrden = ++Orden.contadorOrdenes;
        this._productos = [];
    }
    get idOrden() {
        return this._idOrden;
    }
    addProductos(producto) {
        if (this._productos.length+1 < Orden.MAX_PRODUCTOS) {
            this._productos.push(producto);
        } else {
            console.log("No se pueden agregar más productos a la orden");
        }
    }
    calcularTotal() {
        let total = 0;
        for (let producto of this._productos) {
            total += producto.precio;
        }
        return total;
    }
    mostrarOrden() {
        let productosOrden = "";
        for (let producto of this._productos) {
             productosOrden+="\n{" + producto.mostrarDatos() + "}"

            };
            console.log(`Orden: ${this._idOrden}, Total: $${this.calcularTotal()}, Productos: ${productosOrden}`);
    }
        
}
let producto1 = new Productos("Camisa", 20);
let producto2 = new Productos("Pantalón", 30);
let producto3 = new Productos("Zapatos", 50);
let producto4 = new Productos("Gorra", 10);
let producto5 = new Productos("Chaqueta", 40);
let orden1 = new Orden();
console.log(Orden.MAX_PRODUCTOS)