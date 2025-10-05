import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [NavbarComponent],
})
export class HomeComponent {
  titulo: string = 'Bienvenido a Peluquería App ';
  subtitulo: string = 'Gestioná tus turnos, servicios y clientes de forma sencilla.';
}
