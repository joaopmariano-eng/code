import { Funcionario } from "./Funcionario";

export class PessoaJuridica extends Funcionario {
    private valorBruto: number;
    private imposto: number;

    constructor(
        id: number,
        nome: string,
        telefone: string,
        matricula: number,
        endereco: string,
        valorBruto: number,
        imposto: number
    ) {
        super(id, nome, telefone, matricula, endereco);
        this.valorBruto = valorBruto;
        this.imposto = imposto;
    }

    public override calculaSalario(): void {
        const salario = this.valorBruto - this.imposto;
        console.log(`Salário Pessoa Jurídica (${this.getNome()}): R$ ${salario.toFixed(2)}`);
    }
}