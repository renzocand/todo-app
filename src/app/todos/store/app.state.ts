import { Filter } from "./filter/filter.state";
import { TodoState } from "./todo/todo.state";

export interface AppState {
  todos: TodoState;
  filter: Filter;
}
