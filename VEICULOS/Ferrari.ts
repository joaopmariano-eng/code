import { Veiculo } from "./Veiculos";

export class Ferrari implements Veiculo {
    public ligar(): void {
        console.log("A Ferrari está ligando o motor V8.");
    }

    public desligar(): void {
        console.log("A Ferrari está desligando.");
    }

    public manobrar(): void {
        console.log("A Ferrari está manobrando.");
    }

    public engatar(): void {
        console.log("A Ferrari engatou a primeira marcha.");
    }

    public acelerar(): void {
        console.log("A Ferrari está acelerando!");
    }

    public frear(): void {
        console.log("A Ferrari está freando.");
    }
}