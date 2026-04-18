import { createFeatureSelector, createSelector } from "@ngrx/store";
import { TodoState } from "./todo.state";


export const selectTodosState = createFeatureSelector<TodoState>('todos');

export const selectPendientes = createSelector(
  selectTodosState,
  (todos)=>todos.filter(t=>!t.completado).length
);

export const selectHayCompletados = createSelector(
  selectTodosState,
  (todos)=>todos.some(t=>t.completado)
)
