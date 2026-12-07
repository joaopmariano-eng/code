import { Ferrari } from "./Ferrari";

const ferrari1 = new Ferrari();
const ferrari2 = new Ferrari();

console.log("--- FERRARI 1 ---");
ferrari1.ligar();
ferrari1.engatar();
ferrari1.acelerar();
ferrari1.frear();
ferrari1.manobrar();
ferrari1.desligar();

console.log("\n--- FERRARI 2 ---");
ferrari2.ligar();
ferrari2.acelerar();
ferrari2.frear();
ferrari2.desligar();