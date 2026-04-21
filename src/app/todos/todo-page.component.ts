import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadTodos, toggleTodoComplete } from './state/todos.actions';
import {
  selectAllTodos,
  selectError,
  selectLoading,
  selectPendingTodos
} from './state/todos.selectors';

@Component({
  selector: 'app-todo-page',
  imports: [AsyncPipe],
  templateUrl: './todo-page.component.html',
  styleUrl: './todo-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TodoPageComponent implements OnInit {
  private readonly store = inject(Store);

  readonly todos$ = this.store.select(selectAllTodos);
  readonly pendingTodos$ = this.store.select(selectPendingTodos);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(loadTodos());
  }

  toggleTodo(todoId: number): void {
    this.store.dispatch(toggleTodoComplete({ todoId }));
  }
}
