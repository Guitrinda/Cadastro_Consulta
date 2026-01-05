import { Component, OnInit, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon'
import { MatInputModule } from '@angular/material/input'
import { MatTableModule } from '@angular/material/table'
import { MatCardModule } from '@angular/material/card'
import { FlexLayoutModule } from '@angular/flex-layout'
import { FormsModule } from '@angular/forms'
import { MatButtonModule } from '@angular/material/button'
import { MatSnackBar } from '@angular/material/snack-bar'
import { ClienteService } from '../cliente';
import { Clientes } from '../cadastro/cliente';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-consulta',
  imports: [MatIconModule,
    MatInputModule,
    MatTableModule,
    MatCardModule,
    FlexLayoutModule,
    MatButtonModule,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta implements OnInit {

  nomeBusca: string = '';
  listaClientes: Clientes[] = [];
  colunasTable: string[] = ['id', 'nome', 'cpf', 'dataNascimento', 'email', 'acoes'];
  snack: MatSnackBar = inject(MatSnackBar)

  constructor(
    private service: ClienteService,
    private router: Router
  ) { }

  pesquisar() {
    this.listaClientes = this.service.pesquisarClientes(this.nomeBusca)
  }

  ngOnInit() {
    this.listaClientes = this.service.pesquisarClientes('');
  }

  preparaEditar(id: string) {
    this.router.navigate(['/cadastro'], { queryParams: { "id": id } })
  }

  preparaDeletar(cliente: Clientes) {
    cliente.deletando = true;
  }

  mostrarMensagem(mensagem: string) {
    this.snack.open(mensagem, "OK")
  }

  deletar(cliente: Clientes) {
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarClientes('');
    this.mostrarMensagem("Cadastro removido!")

  }
}
