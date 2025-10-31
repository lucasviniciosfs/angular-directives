import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Modifier } from './app/modifier';

@Component({
  selector: 'app-root',
  imports: [Modifier],   
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview" appModifier>
      Learn more about Angular
    </a>
  `
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
