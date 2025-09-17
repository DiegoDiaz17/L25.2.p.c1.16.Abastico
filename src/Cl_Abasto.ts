import Cl_Cliente from "./Cl_Cliente.js";

export default class Cl_Abasto{
    private acMontoPagar: number;
    private acKgFruta: number;
    private acKgCarne: number;

    constructor(){
        this.acMontoPagar = 0;
        this.acKgFruta = 0;
        this.acKgCarne = 0;
    }
    procesarCliente(c: Cl_Cliente): void{
        //Acumular monto a pagar
        this.acMontoPagar += c.montoPagar()
        //Acumular kg de fruta
        this.acKgFruta += c.kgFruta
        //Acumular kg de carne
        this.acKgCarne += c.kgCarne;
    }
    totalCobrado(): number{
        return this.acMontoPagar;
    }
    remanenteKgFruta(): number{
        return 20-this.acKgFruta;
    }
    remanenteKgCarne(): number{
        return 10-this.acKgCarne;
    }
}