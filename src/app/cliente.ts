import { Injectable } from '@angular/core';
import { Clientes } from './cadastro/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  static REPO_CLIENTES = '_CLIENTES';

  constructor() { }

  salvar(cliente: Clientes): void {
    const storage = this.obterStorage();
    storage.push(cliente);

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
  }

  atualizar(cliente: Clientes) {
    const storage = this.obterStorage();
    storage.forEach(c => {
      if(c.id === cliente.id){
        Object.assign(c, cliente);
      }
      localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
    })
  }

  deletar (cliente: Clientes) {
    const storage = this.obterStorage();

    const novaLista = storage.filter(c => c.id !== cliente.id)

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(novaLista));
  }

  pesquisarClientes(nomeBusca: string) : Clientes[]{
   
    const clientes = this.obterStorage();

    if(!nomeBusca){
      return clientes;
    }

    return clientes.filter(Clientes => Clientes.nome?.indexOf(nomeBusca) !==-1)
  }

  buscarClientePorId(id: string) : Clientes | undefined {
    const clientes = this.obterStorage();
    return clientes.find(cliente => cliente.id === id)
  }


  private obterStorage(): Clientes[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);

    if (repositorioClientes) {
      // aqui convertemos a string para array de Clientes
      const clientes = JSON.parse(repositorioClientes) as Clientes[];
      return clientes;
    }

    // se não existir nada no localStorage, criamos vazio
    const clientes: Clientes[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
    return clientes;
  }
}
