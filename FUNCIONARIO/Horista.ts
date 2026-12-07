import { Funcionario } from "./Funcionario";

export class Horista extends Funcionario {
    private valorHora: number;
    private quantidadeHoras: number;

    constructor(
        id: number,
        nome: string,
        telefone: string,
        matricula: number,
        endereco: string,
        valorHora: number,
        quantidadeHoras: number
    ) {
        super(id, nome, telefone, matricula, endereco);
        this.valorHora = valorHora;
        this.quantidadeHoras = quantidadeHoras;
    }

    public override calculaSalario(): void {
        const salario = this.valorHora * this.quantidadeHoras;
        console.log(`Salário Horista (${this.getNome()}): R$ ${salario.toFixed(2)}`);
    }
}