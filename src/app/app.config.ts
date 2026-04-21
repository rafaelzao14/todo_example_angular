import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';

import { routes } from './app.routes';
import { mockTodosInterceptor } from './todos/data/mock-todos.interceptor';
import { TodosEffects } from './todos/state/todos.effects';
import { TODOS_FEATURE_KEY, todosReducer } from './todos/state/todos.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([mockTodosInterceptor])),
    provideStore({
      [TODOS_FEATURE_KEY]: todosReducer
    }),
    provideEffects([TodosEffects])
  ]
};
