export class Funcionario {
    private id: number;
    private nome: string;
    private telefone: string;
    private matricula: number;
    private endereco: string;

    constructor(id: number, nome: string, telefone: string, matricula: number, endereco: string) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.matricula = matricula;
        this.endereco = endereco;
    }

    public getNome(): string {
        return this.nome;
    }

    public calculaSalario(): void {
        console.log(`Cálculo de salário base do funcionário: ${this.nome}`);
    }
}