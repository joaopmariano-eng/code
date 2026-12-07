import { Funcionario } from "./Funcionario";
import { Jornada } from "./Jornada";
import { Horista } from "./Horista";
import { PessoaJuridica } from "./PessoaJuridica";

// Instanciando a superclasse
const func = new Funcionario(1, "Carlos Silva", "(15) 99999-1111", 101, "Rua A, 10");
func.calculaSalario();

// Instanciando as subclasses
const jornada = new Jornada(2, "Mariana Souza", "(15) 99999-2222", 102, "Rua B, 20", 25.0, 160);
jornada.calculaSalario();

const horista = new Horista(3, "Pedro Lima", "(15) 99999-3333", 103, "Rua C, 30", 40.0, 80);
horista.calculaSalario();

const pj = new PessoaJuridica(4, "Ana Costa", "(15) 99999-4444", 104, "Rua D, 40", 6000.0, 750.0);
pj.calculaSalario();