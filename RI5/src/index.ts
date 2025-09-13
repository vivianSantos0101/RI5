import Empresa from "./model/empresa";
import Endereco from "./model/endereco";
import Funcionario from "./model/funcionario";
import Telefone from "./model/telefone";
import Descritor from "./model/descritor";

let enderecoEmpresa = new Endereco(0, "Caxambu", "Jardim Ismenia", "São José dos Campos");
let telefoneFuncionario1 = new Telefone("12", "95569-0774");
let funcionario1 = new Funcionario("Nathalia", "1", "492.888.333-01", enderecoEmpresa, telefoneFuncionario1);

let funcionarios = [funcionario1];

let empresa = new Empresa("Ct Despertar da Leoa", "CT", "10.131.119/0001-81", enderecoEmpresa, funcionarios);

let descritor = new Descritor();
descritor.descrever(empresa);