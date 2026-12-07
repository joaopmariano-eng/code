import { Computador } from "./Computador";

export class Home implements Computador {
    public ligar(): void {
        console.log("Computador Home ligando.");
    }

    public reiniciar(): void {
        console.log("Computador Home reiniciando.");
    }

    public desligar(): void {
        console.log("Computador Home desligando.");
    }

    public carregandoSistema(): void {
        console.log("Computador Home carregando o sistema operacional...");
    }
}