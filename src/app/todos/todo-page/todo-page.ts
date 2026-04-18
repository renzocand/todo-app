import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodoFooter } from '../todo-footer/todo-footer';
import { TodoAdd } from "../todo-add/todo-add";
import { TodoList } from "../todo-list/todo-list";
import { Store } from '@ngrx/store';
import { toggleAll } from '../store/todo/todo.actions';
import { AppState } from '../store/app.state';

@Component({
  selector: 'app-todo-page',
  imports: [TodoFooter, TodoAdd, TodoList],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoPage {

  private completado:boolean = false;
  private store:Store<AppState> = inject(Store);


  public toggleAll(){
    this.completado = !this.completado;

    this.store.dispatch(toggleAll({completado:this.completado}))

  }

 }
