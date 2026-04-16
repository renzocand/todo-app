import { createReducer, on } from "@ngrx/store";
import { crear } from "./todo.actions";
import { Todo } from "../models/todo.model";


export const initialValue:Todo[] = [];

export const todoReducer = createReducer(initialValue,
  on(crear, (state, {texto})=> [...state, new Todo(texto)] )
)
