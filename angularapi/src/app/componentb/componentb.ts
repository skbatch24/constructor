import { Component } from '@angular/core';
import { Counterservice } from '../counterservice';

@Component({
  selector: 'app-componentb',
  imports: [],
  templateUrl: './componentb.html',
  styleUrl: './componentb.css',
})
export class Componentb {
  constructor(public counterService:Counterservice){}

}
