import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-data',
  imports: [CommonModule,NgModel],
  templateUrl: './data.html',
  styleUrl: './data.css',
})
export class Data {
username: string = '';
  password: string = '';
  errorMessage: string = '';

  // Hardcoded credentials
  private readonly hardcodedUser = {
    username: 'admin',
    password: '12345'
  };

  onLogin() {
    if (this.username === this.hardcodedUser.username &&
        this.password === this.hardcodedUser.password) {
      alert('Login successful!');
      // Navigate or set session here
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }


}
