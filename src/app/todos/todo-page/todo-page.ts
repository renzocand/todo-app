import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TodoFooter } from '../todo-footer/todo-footer';
import { TodoAdd } from "../todo-add/todo-add";
import { TodoList } from "../todo-list/todo-list";

@Component({
  selector: 'app-todo-page',
  imports: [TodoFooter, TodoAdd, TodoList],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoPage { }
