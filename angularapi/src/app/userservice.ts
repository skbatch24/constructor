import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const myObservable=new Observable(observer=>{
  observer.next('First value');
  observer.next('second value');
  setTimeout(()=>{
    observer.next('Thirs value after 2 sec');
    observer.complete();
  },2000);
})

myObservable.subscribe({
  next:value=>console.log(value)
  // complete:()=>console.log('Observable complete')
});
@Injectable({
  providedIn: 'root',
})
export class Userservice {
  private apiUrl='http://jsonplaceholder.typicode.com/users';

  constructor(private http:HttpClient){}

  getUsers():Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl);

  }
  
}
