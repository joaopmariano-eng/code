import * as readline from "readline";

const leia = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(pergunta: string): Promise<string> {
    return new Promise((resolve) => {
        leia.question(pergunta, (resposta: string) => {
            resolve(resposta);
        });
    });
}

function validarInteiroNaoNegativo(valor: number): boolean {
    return (
        !Number.isNaN(valor) &&
        Number.isInteger(valor) &&
        valor >= 0
    );
}

function calcularPontos(vitorias: number, empates: number): number {
    return vitorias * 3 + empates * 1;
}

function calcularSaldoGols(golsMarcados: number, golsSofridos: number): number {
    return golsMarcados - golsSofridos;
}

function verificarSituacao(pontos: number): string {
    if (pontos >= 10) {
        return "Classificada";
    }

    if (pontos >= 6) {
        return "Ainda tem chances";
    }

    return "Eliminada";
}

function encontrarIndiceMaiorPontuacao(
    pontos: number[],
    saldos: number[]
): number {
    let indiceMelhor: number = 0;

    for (let i = 1; i < pontos.length; i++) {
        if (pontos[i] > pontos[indiceMelhor]) {
            indiceMelhor = i;
        } else if (pontos[i] === pontos[indiceMelhor]) {
            if (saldos[i] > saldos[indiceMelhor]) {
                indiceMelhor = i;
            }
        }
    }

    return indiceMelhor;
}

function encontrarIndiceMelhorSaldo(saldos: number[]): number {
    let indiceMelhor: number = 0;

    for (let i = 1; i < saldos.length; i++) {
        if (saldos[i] > saldos[indiceMelhor]) {
            indiceMelhor = i;
        }
    }

    return indiceMelhor;
}

function encontrarIndiceMaisGols(golsMarcados: number[]): number {
    let indiceMelhor: number = 0;

    for (let i = 1; i < golsMarcados.length; i++) {
        if (golsMarcados[i] > golsMarcados[indiceMelhor]) {
            indiceMelhor = i;
        }
    }

    return indiceMelhor;
}

function exibirTabela(
    nomes: string[],
    pontos: number[],
    saldos: number[],
    situacoes: string[]
): void {
    console.log("");
    console.log("======================================================");
    console.log("CLASSIFICAÇÃO DO CAMPEONATO");
    console.log("======================================================");

    for (let i = 0; i < nomes.length; i++) {
        console.log(
            `${nomes[i]} | Pontos: ${pontos[i]} | Saldo: ${saldos[i]} | Situação: ${situacoes[i]}`
        );
    }

    console.log("======================================================");
}

async function lerNumeroValido(mensagem: string): Promise<number> {
    while (true) {
        const entrada: string = await perguntar(mensagem);
        const numero: number = Number(entrada);

        if (entrada.trim() !== "" && validarInteiroNaoNegativo(numero)) {
            return numero;
        }

        console.log("Valor inválido! Digite um número inteiro não negativo.");
    }
}

async function executar(): Promise<void> {
    console.log("===== ORGANIZADOR DE CAMPEONATO =====");

    const nomes: string[] = [];
    const pontos: number[] = [];
    const saldos: number[] = [];
    const golsMarcadosLista: number[] = [];
    const situacoes: string[] = [];

    for (let i = 1; i <= 4; i++) {
        console.log("");
        console.log(`--- Dados da Equipe ${i} ---`);

        let nome: string = await perguntar("Nome da equipe: ");
        while (nome.trim() === "") {
            console.log("O nome da equipe não pode ficar vazio.");
            nome = await perguntar("Nome da equipe: ");
        }

        const vitorias: number = await lerNumeroValido("Vitórias: ");
        const empates: number = await lerNumeroValido("Empates: ");
        const derrotas: number = await lerNumeroValido("Derrotas: ");
        const golsMarcados: number = await lerNumeroValido("Gols marcados: ");
        const golsSofridos: number = await lerNumeroValido("Gols sofridos: ");

        const pontosEquipe: number = calcularPontos(vitorias, empates);
        const saldoEquipe: number = calcularSaldoGols(golsMarcados, golsSofridos);
        const situacaoEquipe: string = verificarSituacao(pontosEquipe);

        nomes.push(nome);
        pontos.push(pontosEquipe);
        saldos.push(saldoEquipe);
        golsMarcadosLista.push(golsMarcados);
        situacoes.push(situacaoEquipe);
    }

    exibirTabela(nomes, pontos, saldos, situacoes);

    const indiceMelhorEquipe: number = encontrarIndiceMaiorPontuacao(
        pontos,
        saldos
    );
    const indiceMelhorSaldo: number = encontrarIndiceMelhorSaldo(saldos);
    const indiceMaisGols: number = encontrarIndiceMaisGols(golsMarcadosLista);

    console.log("");
    console.log("===== DESTAQUES DO TORNEIO =====");
    console.log(`Melhor equipe: ${nomes[indiceMelhorEquipe]}`);
    console.log(
        `Melhor saldo: ${nomes[indiceMelhorSaldo]} (${saldos[indiceMelhorSaldo]})`
    );
    console.log(
        `Mais gols marcados: ${nomes[indiceMaisGols]} (${golsMarcadosLista[indiceMaisGols]})`
    );

    leia.close();
}

executar();
