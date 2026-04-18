import { ActionReducer } from "@ngrx/store";
import { AppState } from "../app.state";


const STORAGE_KEY = 'todoapp-state';

export function localStorageMetaReducer(reducer: ActionReducer<AppState>):ActionReducer<AppState>{
  return (state,action) =>{
    // 1) Hidratar desde localStorage al iniciar (cuando state === undefined)
    if(state === undefined){
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if(saved){
          const parsed = JSON.parse(saved);
          // mergeás lo persistido con los defaults de los slices que no persisten
          state = {
            todos: parsed.todos ?? [],
            filter: 'todos',  // siempre arranca acá, ignora lo guardado
          };
        }
      } catch (error) {
          console.error('Error leyendo de localStorage:', error);
      }
    }

    // 2) Ejecutar el reducer real para obtener el nuevo state
    const nextState = reducer(state,action);

    // 3) Persistir el nuevo state en localStorage
     try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }

    // 4) Devolver el nuevo state
    return nextState;


  }
}
