import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { todoReducer } from './todos/store/todo/todo.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { AppState } from './todos/store/app.state';
import { filterReducer } from './todos/store/filter/filter.reducer';
import { localStorageMetaReducer } from './todos/store/meta-reducers/local-storage.meta-reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore<AppState>({ todos: todoReducer, filter:filterReducer }, {metaReducers: [localStorageMetaReducer]}),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
