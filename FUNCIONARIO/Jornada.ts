import { Funcionario } from "./Funcionario";

export class Jornada extends Funcionario {
    private salarioHora: number;
    private horasTrabalhadas: number;

    constructor(
        id: number,
        nome: string,
        telefone: string,
        matricula: number,
        endereco: string,
        salarioHora: number,
        horasTrabalhadas: number
    ) {
        super(id, nome, telefone, matricula, endereco);
        this.salarioHora = salarioHora;
        this.horasTrabalhadas = horasTrabalhadas;
    }

    public override calculaSalario(): void {
        const salario = this.salarioHora * this.horasTrabalhadas;
        console.log(`Salário Jornada (${this.getNome()}): R$ ${salario.toFixed(2)}`);
    }
}