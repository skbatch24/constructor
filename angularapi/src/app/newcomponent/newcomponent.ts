import { Component, OnInit } from '@angular/core';
import { Userservice } from '../userservice';
import { CommonModule } from '@angular/common';
// import { NgForOf } from "../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-newcomponent',
  imports: [CommonModule],
  templateUrl: './newcomponent.html',
  styleUrl: './newcomponent.css',
})
export class Newcomponent  implements OnInit{
  users:any[]=[];

  constructor(private Userservice:Userservice){}

  ngOnInit(): void {
    this.Userservice.getUsers().subscribe(data=>{
      this.users=data;
    })
  }


}
