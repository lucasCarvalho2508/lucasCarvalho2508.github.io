import { Component } from '@angular/core';
import { Icone } from './icone';
import { CATEGORIAS, FORMACAO, PERFIL } from './perfil';

@Component({
  selector: 'app-vitrine',
  imports: [Icone],
  templateUrl: './vitrine.html',
  styleUrl: './vitrine.scss',
})
export class Vitrine {
  readonly perfil = PERFIL;
  readonly formacao = FORMACAO;
  readonly categorias = CATEGORIAS;
  readonly ano = new Date().getFullYear();
}
