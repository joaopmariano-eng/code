import { Computador } from "./Computador";


export class Gamer implements Computador {
    public ligar(): void {
        console.log("PC Gamer ligando com RGB ativado.");
    }

    public reiniciar(): void {
        console.log("PC Gamer reiniciando via SSD NVMe.");
    }

    public desligar(): void {
        console.log("PC Gamer desligando.");
    }

    public carregandoSistema(): void {
        console.log("PC Gamer carregando o sistema e drivers de vídeo...");
    }
}