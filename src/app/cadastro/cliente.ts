import {v4 as uuid} from 'uuid'

export class Clientes{
    id?: string;
    nome?: string;
    email?: string;
    dataNascimento?: string;
    cpf?: string;
    deletando: boolean = false;
    uf?: string;
    municipio?: string;

    static newCliente(){

        const cliente = new Clientes();
        cliente.id = uuid();
        return cliente;

    }

}