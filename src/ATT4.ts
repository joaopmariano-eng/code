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

function validarNota(nota: number): boolean {
  return !Number.isNaN(nota) && nota >= 0 && nota <= 10;
}

function calcularMedia(notas: number[]): number {
  let soma: number = 0;

  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }

  return soma / notas.length;
}

function maiorNota(notas: number[]): number {
  let maior: number = notas[0];

  for (let i = 1; i < notas.length; i++) {
    if (notas[i] > maior) {
      maior = notas[i];
    }
  }

  return maior;
}

function menorNota(notas: number[]): number {
  let menor: number = notas[0];

  for (let i = 1; i < notas.length; i++) {
    if (notas[i] < menor) {
      menor = notas[i];
    }
  }

  return menor;
}

function contarNotasAltas(notas: number[]): number {
  let contador: number = 0;

  for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 8) {
      contador++;
    }
  }

  return contador;
}

function classificarAvaliacao(media: number): string {
  if (media < 5) {
    return "Fraco";
  }

  if (media < 7) {
    return "Regular";
  }

  if (media < 9) {
    return "Muito bom";
  }

  return "Excelente";
}

function exibirRelatorio(
  titulo: string,
  notas: number[],
  media: number,
  maior: number,
  menor: number,
  qtAltas: number,
  classificacao: string
): void {
  console.log("");
  console.log("========================================");
  console.log(`AVALIAÇÃO: ${titulo}`);
  console.log("========================================");
  console.log(`Notas: ${notas.join(", ")}`);
  console.log(`Média: ${media.toFixed(2)}`);
  console.log(`Maior nota: ${maior}`);
  console.log(`Menor nota: ${menor}`);
  console.log(`Notas >= 8: ${qtAltas}`);
  console.log(`Classificação: ${classificacao}`);
  console.log("========================================");
}

async function executar(): Promise<void> {
  const titulo: string = await perguntar("Nome do filme ou jogo: ");

  if (titulo.trim() === "") {
    console.log("");
    console.log("Erro: o nome do filme ou jogo não pode ficar vazio.");
    leia.close();
    return;
  }

  const criterios: string[] = [
    "História / Enredo",
    "Visual / Gráficos",
    "Trilha sonora",
    "Imersão / Entretenimento",
    "Final / Conclusão"
  ];

  const notas: number[] = [];

  for (let i = 0; i < criterios.length; i++) {
    let notaValida: boolean = false;

    while (!notaValida) {
      const entrada: string = await perguntar(`Nota para ${criterios[i]}: `);
      const nota: number = Number(entrada);

      if (entrada.trim() !== "" && validarNota(nota)) {
        notas.push(nota);
        notaValida = true;
      } else {
        console.log("Nota inválida! Digite um valor entre 0 e 10.");
      }
    }
  }

  const media: number = calcularMedia(notas);
  const maior: number = maiorNota(notas);
  const menor: number = menorNota(notas);
  const qtAltas: number = contarNotasAltas(notas);
  const classificacao: string = classificarAvaliacao(media);

  exibirRelatorio(
    titulo,
    notas,
    media,
    maior,
    menor,
    qtAltas,
    classificacao
  );

  leia.close();
}

executar();