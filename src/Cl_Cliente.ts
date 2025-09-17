export default class Cl_Cliente{
    private _nombre: string;
    private _kgFruta: number;
    private _kgCarne: number;

    constructor(nombre: string, kgFruta: number, kgCarne: number){
        this._nombre = nombre;
        this._kgFruta = kgFruta;
        this._kgCarne = kgCarne;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string{
        return this._nombre;
    }
    set kgFruta(kgFruta: number){
        this._kgFruta = +kgFruta;
    }
    get kgFruta(): number{
        return this._kgFruta;
    }
    set kgCarne(kgCarne: number){
        this._kgCarne = +kgCarne;
    }
    get kgCarne(): number{
        return this._kgCarne;   
    }
    montoPagar(): number{
        return (2*this.kgFruta) + (5*this.kgCarne);
    }
}