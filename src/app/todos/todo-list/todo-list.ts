import { ChangeDetectionStrategy, Component, computed, inject, OnInit, Signal } from '@angular/core';
import { TodoItem } from "../todo-item/todo-item";
import { Store } from '@ngrx/store';
import { Todo } from '../models/todo.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppState } from '../store/app.state';
import { Filter } from '../store/filter/filter.state';
import { selectTodosState } from '../store/todo/todo.selectors';
import { selectFilterState } from '../store/filter/filter.selectors';
import { selectTodosVisibles } from '../store/app.selectors';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList {

  private store:Store<AppState> = inject(Store);

  // private todos:Signal<Todo[]> = toSignal(this.store.select(selectTodosState), {requireSync:true});
  // private filter:Signal<Filter> = toSignal(this.store.select(selectFilterState), {requireSync:true});
  // public todosVisibles = computed(()=>{
  //   const lista = this.todos();
  //   switch(this.filter()){
  //     case 'todos':
  //       return lista;
  //     case 'pendientes':
  //       return lista.filter(item=>!item.completado);
  //     case 'completados':
  //       return lista.filter(item=>item.completado);
  //   }
  // })

  public todosVisibles = toSignal(this.store.select(selectTodosVisibles), {requireSync:true});













 }
