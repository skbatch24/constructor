import { Component } from '@angular/core';
import { Counterservice } from '../counterservice';

@Component({
  selector: 'app-component-a',
  imports: [],
  templateUrl: './component-a.html',
  styleUrl: './component-a.css',
})
export class ComponentA {
   constructor(public counterService:Counterservice){}

}
