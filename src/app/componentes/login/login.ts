import { Component } from '@angular/core';
import { Bienvenidos } from '../bienvenidos/bienvenidos';
import { Error } from './../error/error';
import { Usuario } from '../../clases/usuario';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [Bienvenidos, Error, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  nombre: string = "";
  clave: string ="";
  usuario1: Usuario = new Usuario('Lucia', '12345');
  usuarioValido: boolean = false;
  mostrarBienvenidos = true;

  validarUsuario(){
    if (this.nombre === this.usuario1.nombre && this.clave === this.usuario1.clave) {
      this.usuarioValido = true;
    } else {
      this.usuarioValido = false;
    }
    this.mostrarBienvenidos = false;
  }
}


