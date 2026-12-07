import { Calculos } from "./Calculos";

export class Calculando implements Calculos {
    private num1: number;
    private num2: number;

    constructor(num1: number, num2: number) {
        this.num1 = num1;
        this.num2 = num2;
    }

    public somar(): number {
        return this.num1 + this.num2;
    }

    public sub(): number {
        return this.num1 - this.num2;
    }

    public mult(): number {
        return this.num1 * this.num2;
    }

    public div(): number {
        return Math.trunc(this.num1 / this.num2);
    }

    public exp(): number {
        return Math.trunc(Math.pow(this.num1, this.num2));
    }
}