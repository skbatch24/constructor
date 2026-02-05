import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Newcomponent } from "./newcomponent/newcomponent";
import { Countercomponent } from "./countercomponent/countercomponent";
import { Componentb } from "./componentb/componentb";
import { ComponentA } from "./component-a/component-a";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Newcomponent, Countercomponent, Componentb, ComponentA],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularapi');
}
