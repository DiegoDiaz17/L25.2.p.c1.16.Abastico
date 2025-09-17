import Cl_Cliente from "./Cl_Cliente.js";
import Cl_Abasto from "./Cl_Abasto.js";

const cliente1: Cl_Cliente = new Cl_Cliente("Ana", 3, 1);
const cliente2: Cl_Cliente = new Cl_Cliente("Eva", 0, 4);
const cliente3: Cl_Cliente = new Cl_Cliente("Leo", 3, 2);
const cliente4: Cl_Cliente = new Cl_Cliente("Ray", 8, 0);
const abasto: Cl_Abasto = new Cl_Abasto;

abasto.procesarCliente(cliente1);
abasto.procesarCliente(cliente2);
abasto.procesarCliente(cliente3);
abasto.procesarCliente(cliente4);

alert(`${cliente1.nombre} debe pagar ${cliente1.montoPagar()}$`);
alert(`${cliente2.nombre} debe pagar ${cliente2.montoPagar()}$`);
alert(`${cliente3.nombre} debe pagar ${cliente3.montoPagar()}$`);
alert(`${cliente4.nombre} debe pagar ${cliente4.montoPagar()}$`);
alert(`Total cobrado: ${abasto.totalCobrado()}$`);
alert(`Quedan ${abasto.remanenteKgFruta()} kgs de frutas`);
alert(`Quedan ${abasto.remanenteKgCarne()} kgs de carne`);

console.log(`${cliente1.nombre} debe pagar ${cliente1.montoPagar()}$`);
console.log(`${cliente2.nombre} debe pagar ${cliente2.montoPagar()}$`);
console.log(`${cliente3.nombre} debe pagar ${cliente3.montoPagar()}$`);
console.log(`${cliente4.nombre} debe pagar ${cliente4.montoPagar()}$`);
console.log(`Total cobrado: ${abasto.totalCobrado()}$`);
console.log(`Quedan ${abasto.remanenteKgFruta()} kgs de frutas`);
console.log(`Quedan ${abasto.remanenteKgCarne()} kgs de carne`);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `
        <p>${cliente1.nombre} debe pagar ${cliente1.montoPagar()}$</p>
        <p>${cliente2.nombre} debe pagar ${cliente2.montoPagar()}$</p>
        <p>${cliente3.nombre} debe pagar ${cliente3.montoPagar()}$</p>
        <p>${cliente4.nombre} debe pagar ${cliente4.montoPagar()}$</p>
        <p>Total cobrado: ${abasto.totalCobrado()}$</p>
        <p>Quedan ${abasto.remanenteKgFruta()} kgs de frutas</p>
        <p>Quedan ${abasto.remanenteKgCarne()} kgs de carne</p>
    `;
}
else console.error("No se pudo encontrar el elemento con el id 'salida'.");