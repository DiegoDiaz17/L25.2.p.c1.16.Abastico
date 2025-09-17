export default class Cl_Abasto {
    constructor() {
        this.acMontoPagar = 0;
        this.acKgFruta = 0;
        this.acKgCarne = 0;
    }
    procesarCliente(c) {
        //Acumular monto a pagar
        this.acMontoPagar += c.montoPagar();
        //Acumular kg de fruta
        this.acKgFruta += c.kgFruta;
        //Acumular kg de carne
        this.acKgCarne += c.kgCarne;
    }
    totalCobrado() {
        return this.acMontoPagar;
    }
    remanenteKgFruta() {
        return 20 - this.acKgFruta;
    }
    remanenteKgCarne() {
        return 10 - this.acKgCarne;
    }
}
