import { createFeature, createReducer, on } from '@ngrx/store';
import {
  loadTodos,
  loadTodosError,
  loadTodosSuccess,
  toggleTodoComplete
} from './todos.actions';
import { Todo } from '../models/todo.model';

export const TODOS_FEATURE_KEY = 'todos';

export interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

export const initialTodosState: TodosState = {
  todos: [],
  loading: false,
  error: null
};

export const todosReducer = createReducer(
  initialTodosState,
  on(loadTodos, (state): TodosState => ({
    ...state,
    loading: true,
    error: null
  })),
  on(loadTodosSuccess, (state, { todos }): TodosState => ({
    ...state,
    todos,
    loading: false,
    error: null
  })),
  on(loadTodosError, (state, { error }): TodosState => ({
    ...state,
    loading: false,
    error
  })),
  on(toggleTodoComplete, (state, { todoId }): TodosState => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
    )
  }))
);

export const todosFeature = createFeature({
  name: TODOS_FEATURE_KEY,
  reducer: todosReducer
});
