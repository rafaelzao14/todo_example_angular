import { Component } from '@angular/core';
import { TodoPageComponent } from './todos/todo-page.component';

@Component({
  selector: 'app-root',
  imports: [TodoPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
