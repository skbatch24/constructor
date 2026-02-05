import { Component } from '@angular/core';

@Component({
  selector: 'app-countercomponent',
  imports: [],
  templateUrl: './countercomponent.html',
  styleUrl: './countercomponent.css',
})
export class Countercomponent {
  count:number=0;

  increment()
  {
    this.count++;
  }
  decrement()
  {
    this.count--;
  }
  reset(){
    this.count=0;
  }


}
