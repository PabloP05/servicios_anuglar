import { Component, OnInit } from '@angular/core';
import { ServicioDatosService } from 'src/app/services/servicio-datos.service';

@Component({
  selector: 'app-componente-carta',
  templateUrl: './componente-carta.component.html',
  styleUrls: ['./componente-carta.component.css']
})
export class ComponenteCartaComponent implements OnInit{
  constructor(private _servicio: ServicioDatosService){

  }
    datosCargados:any;

  ngOnInit(): void {
    this.datosCargados = this._servicio.getArrayCompleto();
  }
}
