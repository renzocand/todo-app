import { ChangeDetectionStrategy, Component, inject, OnInit, Signal } from '@angular/core';
import { TodoItem } from "../todo-item/todo-item";
import { Store } from '@ngrx/store';
import { Todo } from '../models/todo.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppState } from '../store/todo.state';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList {

  private store:Store<AppState> = inject(Store);

  public todos:Signal<Todo[]> = toSignal(this.store.select(state=>state.todos), {requireSync:true});



 }
