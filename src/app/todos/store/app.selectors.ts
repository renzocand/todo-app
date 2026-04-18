import { createSelector } from "@ngrx/store";
import { selectTodosState } from "./todo/todo.selectors";
import { selectFilterState } from "./filter/filter.selectors";

export const selectTodosVisibles = createSelector(
  selectTodosState,
  selectFilterState,
  (todos,filter)=>{
    switch(filter){
      case 'pendientes':
        return todos.filter(t=>!t.completado)
      case 'completados':
        return todos.filter(t=>t.completado)
      case 'todos':
        return todos
    }
  }
)
