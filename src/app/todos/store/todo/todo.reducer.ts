import { createReducer, on } from "@ngrx/store";
import { crear, desmarcarCompletado, marcarCompletado,actualizarTexto, eliminarUno, toggleAll, eliminarCompletados } from "./todo.actions";
import {  Todo } from "../../models/todo.model";


export const initialTodos:Todo[] = [];

export const todoReducer = createReducer<Todo[]>(initialTodos,
  on(crear, (state, {id,texto})=> [...state, {id,texto,completado:false}] ),
  on( marcarCompletado, (state, {id})=>
    state.map(t=>t.id === id ? {...t,completado:true} : t)
  ),
  on(desmarcarCompletado , (state, {id})=>
    state.map(t=>t.id === id ? {...t,completado:false}: t )
  ),
  on(actualizarTexto, (state,{id,texto})=>
    state.map(t=>t.id===id ? {...t, texto}:t)
  ),
  on(eliminarUno, (state,{id})=> state.filter(t=>t.id !== id ) ),
  on(toggleAll, (state,{completado}) => state.map(t=> ({...t,completado}) )),

  on(eliminarCompletados, state=> state.filter(t=>!t.completado) )

)
