import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { TodosApiService } from '../data/todos-api.service';
import { loadTodos, loadTodosError, loadTodosSuccess } from './todos.actions';

@Injectable()
export class TodosEffects {
  private readonly actions$ = inject(Actions);
  private readonly todosApiService = inject(TodosApiService);

  readonly loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTodos),
      switchMap(() =>
        this.todosApiService.getTodos().pipe(
          map((todos) => loadTodosSuccess({ todos })),
          catchError(() =>
            of(loadTodosError({ error: 'Nao foi possivel carregar as tarefas.' }))
          )
        )
      )
    )
  );
}
