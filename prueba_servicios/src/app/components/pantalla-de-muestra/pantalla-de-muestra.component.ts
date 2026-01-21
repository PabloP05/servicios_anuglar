import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pantalla-de-muestra',
  templateUrl: './pantalla-de-muestra.component.html',
  styleUrls: ['./pantalla-de-muestra.component.css']
})
export class PantallaDeMuestraComponent implements OnInit {
  
  constructor(private _ruta:ActivatedRoute){

  }
  nombre?:string;
  foto?:string;
  descripcion?:string;

  ngOnInit(): void {
    this._ruta.params.subscribe(param=>{
        this.nombre= param['nombre'];
        this.foto = param['foto'];
        this.descripcion = param['descripcion'];
    })
  }
}
