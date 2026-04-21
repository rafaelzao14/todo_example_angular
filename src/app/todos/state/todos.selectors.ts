import { createSelector } from '@ngrx/store';
import { todosFeature } from './todos.reducer';

export const {
  selectTodosState,
  selectTodos,
  selectLoading,
  selectError
} = todosFeature;

export const selectAllTodos = createSelector(selectTodos, (todos) => todos);

export const selectPendingTodos = createSelector(selectAllTodos, (todos) =>
  todos.filter((todo) => !todo.completed)
);
