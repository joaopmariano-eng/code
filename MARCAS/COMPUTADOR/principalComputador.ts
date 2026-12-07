import { Gamer } from "./Gamer";
import { Home } from "./Home";

const pcGamer = new Gamer();
const pcHome = new Home();

console.log("--- COMPUTADOR GAMER ---");
pcGamer.ligar();
pcGamer.carregandoSistema();
pcGamer.reiniciar();
pcGamer.desligar();

console.log("\n--- COMPUTADOR HOME ---");
pcHome.ligar();
pcHome.carregandoSistema();
pcHome.reiniciar();
pcHome.desligar();