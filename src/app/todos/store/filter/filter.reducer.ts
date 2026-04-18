import { createReducer, on } from "@ngrx/store";
import { Filter } from "./filter.state";
import { filterChanged } from "./filter.actions";


export const initialFilter:Filter = 'todos';

export const filterReducer = createReducer<Filter>(initialFilter,
  on(filterChanged, (_state, {filter})=>filter)
)
