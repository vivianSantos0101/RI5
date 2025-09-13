"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var empresa_1 = __importDefault(require("./model/empresa"));
var endereco_1 = __importDefault(require("./model/endereco"));
var funcionario_1 = __importDefault(require("./model/funcionario"));
var telefone_1 = __importDefault(require("./model/telefone"));
var descritor_1 = __importDefault(require("./model/descritor"));
var enderecoEmpresa = new endereco_1.default(0, "Caxambu", "Jardim Ismenia", "São José dos Campos");
var telefoneFuncionario1 = new telefone_1.default("12", "95569-0774");
var funcionario1 = new funcionario_1.default("Nathalia", "1", "492.888.333-01", enderecoEmpresa, telefoneFuncionario1);
var funcionarios = [funcionario1];
var empresa = new empresa_1.default("Ct Despertar da Leoa", "CT", "10.131.119/0001-81", enderecoEmpresa, funcionarios);
var descritor = new descritor_1.default();
descritor.descrever(empresa);
