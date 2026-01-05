import { Component, OnInit, inject } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatCardModule } from '@angular/material/card'
import { MatFormField } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { MatSnackBar } from '@angular/material/snack-bar'
import { MatSelectModule, MatSelectChange } from '@angular/material/select'
import { FormsModule } from '@angular/forms'
import { Clientes } from './cliente';
import { ClienteService } from '../cliente';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask} from 'ngx-mask'
import { BrasilapiService } from '../brasilapi';
import { Municipio, Estado } from '../brasilapi.models';
import { CommonModule, NgForOf } from "@angular/common"



@Component({
  selector: 'app-cadastro',
  imports: [FlexLayoutModule,
    MatCardModule,
    FormsModule,
    MatFormField,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    NgxMaskDirective, NgForOf], providers : [
    provideNgxMask()
   ],
    
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})
export class Cadastro implements OnInit {

  cliente: Clientes = Clientes.newCliente();
  atualizando: boolean = false;
  snack: MatSnackBar = inject (MatSnackBar);
  estados: Estado[] = [];
  municipios: Municipio[] = [];

  constructor(
    private service: ClienteService,
    private brasilApiService: BrasilapiService,
    private route: ActivatedRoute,
    private router: Router

  ) {

  }


 ngOnInit(): void {
    this.route.queryParamMap.subscribe( (query: any) => {
        const params = query['params']
        const id = params['id']
        if(id){
          let clienteEncontrado = this.service.buscarClientePorId(id);
          if(clienteEncontrado){
            this.atualizando = true;
            this.cliente = clienteEncontrado;
            if(this.cliente.uf){
              const event = { value: this.cliente.uf }
              this.carregarMunicipios(event as MatSelectChange);
            }
          }
        }
    })

    this.carregarUFs();
  }

    carregarMunicipios(event: MatSelectChange){
    const ufSelecionada = event.value;
    this.brasilApiService.listarMunicipios(ufSelecionada).subscribe({
      next: listaMunicipios => this.municipios = listaMunicipios,
      error: erro => console.log('ocorreu um erro: ', erro)
    })
  }



  carregarUFs(){

    this.brasilApiService.listarUFs().subscribe({
      next: listaEstados => this.estados = listaEstados,
      error: erro => console.log("ocorreu um erro: ", erro)

    })
  }

  mostrarMensagem(mensagem: string){
    this.snack.open(mensagem, "OK")
  }
  

  salvar() {
    if(!this.atualizando){
    this.service.salvar(this.cliente);
    this.cliente = Clientes.newCliente();
    this.mostrarMensagem("Salvo com sucesso!")
    }
    else {
      this.service.atualizar(this.cliente);
      this.router.navigate(['/consulta'])
      this.mostrarMensagem("Atualizado com sucesso!")
    }
  }
}

