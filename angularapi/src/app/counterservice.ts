import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Counterservice {
  //this houlds the currnt state
  private countSource=new BehaviorSubject<number>(0);

  //obervable stream for components to subscribe.
  count=this.countSource.asObservable();

  //method to update state
  increment()
  {
    this.countSource.next(this.countSource.value+1);
  }
  decrement()
  {
    this.countSource.next(this.countSource.value-1);
  }
  reset()
  {
    this.countSource.next(0);
  }
  
}
