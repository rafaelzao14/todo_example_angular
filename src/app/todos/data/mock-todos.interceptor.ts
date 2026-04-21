import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';
import { Todo } from '../models/todo.model';

const MOCK_TODOS: Todo[] = [
  { id: 1, title: 'Comprar items de limpeza da casa', completed: true },
  { id: 2, title: 'Buscar filho na escola as 17:30', completed: false },
  { id: 3, title: 'Estudo e leitura  ', completed: false },
  { id: 4, title: 'Ir para academia', completed: false }
];

export const mockTodosInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  if (req.method === 'GET' && req.url === '/api/todos') {
    return of(
      new HttpResponse({
        status: 200,
        body: MOCK_TODOS
      })
    ).pipe(delay(600));
  }

  return next(req);
};
