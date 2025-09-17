export default class Cl_Cliente {
    constructor(nombre, kgFruta, kgCarne) {
        this._nombre = nombre;
        this._kgFruta = kgFruta;
        this._kgCarne = kgCarne;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set kgFruta(kgFruta) {
        this._kgFruta = +kgFruta;
    }
    get kgFruta() {
        return this._kgFruta;
    }
    set kgCarne(kgCarne) {
        this._kgCarne = +kgCarne;
    }
    get kgCarne() {
        return this._kgCarne;
    }
    montoPagar() {
        return (2 * this.kgFruta) + (5 * this.kgCarne);
    }
}
